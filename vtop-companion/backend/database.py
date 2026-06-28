import os
import json
import logging
from typing import Dict, Any, List, Optional
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import ServerSelectionTimeoutError
from config import settings

logger = logging.getLogger("vtop-companion-db")
logging.basicConfig(level=logging.INFO)

# Directory for file-based database fallback
DATA_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "data")
os.makedirs(DATA_DIR, exist_ok=True)

class JSONCollection:
    def __init__(self, collection_name: str):
        self.file_path = os.path.join(DATA_DIR, f"{collection_name}.json")
        self.collection_name = collection_name
        self._init_file()

    def _init_file(self):
        if not os.path.exists(self.file_path):
            with open(self.file_path, "w") as f:
                json.dump([], f, indent=2)

    def _load(self) -> List[Dict[str, Any]]:
        try:
            with open(self.file_path, "r") as f:
                return json.load(f)
        except Exception:
            return []

    def _save(self, data: List[Dict[str, Any]]):
        with open(self.file_path, "w") as f:
            json.dump(data, f, indent=2)

    def _matches(self, doc: Dict[str, Any], query: Dict[str, Any]) -> bool:
        for k, v in query.items():
            # Support dotted notation for nested queries if needed, otherwise direct matching
            if k not in doc or doc[k] != v:
                return False
        return True

    async def find_one(self, query: Dict[str, Any]) -> Optional[Dict[str, Any]]:
        docs = self._load()
        for doc in docs:
            if self._matches(doc, query):
                return doc
        return None

    async def update_one(self, query: Dict[str, Any], update: Dict[str, Any], upsert: bool = False):
        docs = self._load()
        matched_idx = -1
        for idx, doc in enumerate(docs):
            if self._matches(doc, query):
                matched_idx = idx
                break

        # Extract $set fields
        set_fields = update.get("$set", update)

        if matched_idx >= 0:
            docs[matched_idx].update(set_fields)
            self._save(docs)
            return True
        elif upsert:
            new_doc = {**query}
            new_doc.update(set_fields)
            # Ensure an _id exists
            if "_id" not in new_doc:
                new_doc["_id"] = str(len(docs) + 1)
            docs.append(new_doc)
            self._save(docs)
            return True
        return False

    async def insert_one(self, document: Dict[str, Any]):
        docs = self._load()
        doc = {**document}
        if "_id" not in doc:
            doc["_id"] = str(len(docs) + 1)
        docs.append(doc)
        self._save(docs)
        return doc

class JSONDatabase:
    def __init__(self):
        self.collections = {}

    def get_collection(self, name: str) -> JSONCollection:
        if name not in self.collections:
            self.collections[name] = JSONCollection(name)
        return self.collections[name]

# Global DB client variables
db_client = None
db = None
is_mongodb_connected = False

async def init_db():
    global db_client, db, is_mongodb_connected
    try:
        logger.info(f"Connecting to MongoDB at {settings.MONGODB_URI}...")
        client = AsyncIOMotorClient(settings.MONGODB_URI, serverSelectionTimeoutMS=1500)
        # Verify connection by pinging server
        await client.admin.command('ping')
        
        db_client = client
        db = client[settings.DB_NAME]
        is_mongodb_connected = True
        logger.info("Successfully connected to MongoDB!")
    except Exception as e:
        logger.warning(f"MongoDB connection failed: {e}. Falling back to Local JSON database.")
        db = JSONDatabase()
        is_mongodb_connected = False

def get_collection(name: str):
    if is_mongodb_connected:
        return db[name]
    else:
        return db.get_collection(name)
