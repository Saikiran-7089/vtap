import io
import datetime
import logging
from typing import Dict, Any, List, Optional
from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import StreamingResponse
from jose import JWTError, jwt
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

# ReportLab imports for PDF
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib import colors

# OpenPyXL imports for Excel
import openpyxl
from openpyxl.styles import Font, Alignment, PatternFill

# Local imports
from config import settings
from database import init_db, get_collection
from models import (
    LoginRequest, TokenResponse, UserPreferences, UpdatePreferencesRequest,
    DashboardResponse, StudentProfile, AttendanceResponse, SubjectAttendance,
    TimetableSlot, ExamScheduleItem, PerformanceResponse, GPAInfo, MarksDetail
)

# Set up logging
logger = logging.getLogger("vtop-companion-api")
logging.basicConfig(level=logging.INFO)

app = FastAPI(title=settings.PROJECT_NAME)

# CORS Middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

security = HTTPBearer()

# Try to import vitap_vtop_client
try:
    from vitap_vtop_client.client import VtopClient
    from vitap_vtop_client.exceptions import VitapVtopClientError, VtopLoginError
    HAS_VTOP_CLIENT = True
    logger.info("vitap-vtop-client successfully imported!")
except ImportError:
    HAS_VTOP_CLIENT = False
    logger.warning("vitap-vtop-client not installed. Running in mock-only integration mode.")

# ----------------- Database Startup -----------------
@app.on_event("startup")
async def startup_db_client():
    await init_db()

# ----------------- Mock Data Definitions -----------------
MOCK_PROFILE = StudentProfile(
    name="Aditya Vardhan",
    reg_no="24MIC7183",
    branch="Integrated M.Tech Computer Science & Engineering (Software Engineering)",
    school="School of Computer Science & Engineering (SENSE)",
    mentor_name="Dr. K. Raghavan",
    mentor_email="raghavan.k@vitap.ac.in",
    photo_url=None
)

MOCK_ATTENDANCE = AttendanceResponse(
    overall_percentage=83.2,
    subjects=[
        SubjectAttendance(code="MATA101L", title="Calculus and Laplace Transforms", type="Theory", attended=24, total=26, percentage=92.3, slots=["A1", "A2"]),
        SubjectAttendance(code="CSE1001", title="Structured and Object Oriented Programming", type="Lab", attended=18, total=20, percentage=90.0, slots=["L1", "L2"]),
        SubjectAttendance(code="CSE1002", title="Digital Logic and Microprocessors", type="Theory", attended=15, total=22, percentage=68.1, slots=["B1", "B2"]),
        SubjectAttendance(code="ENG1001", title="Technical English Communication", type="Theory", attended=14, total=16, percentage=87.5, slots=["C1"]),
        SubjectAttendance(code="PHY1001", title="Engineering Physics", type="Theory", attended=20, total=28, percentage=71.4, slots=["D1", "D2"]),
        SubjectAttendance(code="CHY1002", title="Environmental Studies", type="Theory", attended=10, total=10, percentage=100.0, slots=["E1"])
    ]
)

MOCK_TIMETABLE = [
    TimetableSlot(day="Monday", slot="A1", time="09:00 AM - 09:50 AM", subject_code="MATA101L", subject_title="Calculus and Laplace Transforms", room="CB-302"),
    TimetableSlot(day="Monday", slot="L1", time="11:00 AM - 12:40 PM", subject_code="CSE1001", subject_title="Structured and Object Oriented Programming", room="LAB-405"),
    
    TimetableSlot(day="Tuesday", slot="B1", time="10:00 AM - 10:50 AM", subject_code="CSE1002", subject_title="Digital Logic and Microprocessors", room="CB-204"),
    TimetableSlot(day="Tuesday", slot="D1", time="02:00 PM - 02:50 PM", subject_code="PHY1001", subject_title="Engineering Physics", room="CB-102"),
    
    TimetableSlot(day="Wednesday", slot="A2", time="09:00 AM - 09:50 AM", subject_code="MATA101L", subject_title="Calculus and Laplace Transforms", room="CB-302"),
    TimetableSlot(day="Wednesday", slot="L2", time="11:00 AM - 12:40 PM", subject_code="CSE1001", subject_title="Structured and Object Oriented Programming", room="LAB-405"),
    
    TimetableSlot(day="Thursday", slot="B2", time="10:00 AM - 10:50 AM", subject_code="CSE1002", subject_title="Digital Logic and Microprocessors", room="CB-204"),
    TimetableSlot(day="Thursday", slot="C1", time="03:00 PM - 03:50 PM", subject_code="ENG1001", subject_title="Technical English Communication", room="CB-501"),
    
    TimetableSlot(day="Friday", slot="D2", time="09:00 AM - 09:50 AM", subject_code="PHY1001", subject_title="Engineering Physics", room="CB-102"),
    TimetableSlot(day="Friday", slot="E1", time="01:00 PM - 01:50 PM", subject_code="CHY1002", subject_title="Environmental Studies", room="CB-303")
]

# Note: Dates are set relative to 2026-06-28 (future exams)
MOCK_EXAMS = [
    ExamScheduleItem(subject_code="MATA101L", subject_title="Calculus and Laplace Transforms", date="2026-07-15", time="09:00 AM - 12:00 PM", room="SJT-402", session="FN"),
    ExamScheduleItem(subject_code="CSE1002", subject_title="Digital Logic and Microprocessors", date="2026-07-17", time="02:00 PM - 05:00 PM", room="SJT-205", session="AN"),
    ExamScheduleItem(subject_code="PHY1001", subject_title="Engineering Physics", date="2026-07-20", time="09:00 AM - 12:00 PM", room="SJT-106", session="FN")
]

MOCK_PERFORMANCE = PerformanceResponse(
    cgpa=8.78,
    total_credits=60,
    gpa_history=[
        GPAInfo(semester="Fall Sem 24-25", gpa=8.82, credits=20),
        GPAInfo(semester="Winter Sem 24-25", gpa=8.65, credits=22),
        GPAInfo(semester="Fall Sem 25-26", gpa=8.90, credits=18)
    ],
    marks_distribution=[
        MarksDetail(subject_code="MATA101L", subject_title="Calculus", component="CAT1", max_marks=50, scored_marks=44, weightage=30),
        MarksDetail(subject_code="MATA101L", subject_title="Calculus", component="CAT2", max_marks=50, scored_marks=42, weightage=30),
        MarksDetail(subject_code="MATA101L", subject_title="Calculus", component="FAT", max_marks=100, scored_marks=86, weightage=40),
        
        MarksDetail(subject_code="CSE1002", subject_title="Digital Logic", component="CAT1", max_marks=50, scored_marks=35, weightage=30),
        MarksDetail(subject_code="CSE1002", subject_title="Digital Logic", component="CAT2", max_marks=50, scored_marks=32, weightage=30),
        MarksDetail(subject_code="CSE1002", subject_title="Digital Logic", component="FAT", max_marks=100, scored_marks=70, weightage=40),
        
        MarksDetail(subject_code="PHY1001", subject_title="Engineering Physics", component="CAT1", max_marks=50, scored_marks=38, weightage=30),
        MarksDetail(subject_code="PHY1001", subject_title="Engineering Physics", component="CAT2", max_marks=50, scored_marks=40, weightage=30),
        MarksDetail(subject_code="PHY1001", subject_title="Engineering Physics", component="FAT", max_marks=100, scored_marks=75, weightage=40)
    ]
)

# ----------------- JWT Security Helpers -----------------
def create_access_token(data: dict):
    to_encode = data.copy()
    expire = datetime.datetime.utcnow() + datetime.timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(to_encode, settings.JWT_SECRET, algorithm=settings.JWT_ALGORITHM)
    return encoded_jwt

async def get_current_user(credentials: HTTPAuthorizationCredentials = Depends(security)) -> str:
    token = credentials.credentials
    try:
        payload = jwt.decode(token, settings.JWT_SECRET, algorithms=[settings.JWT_ALGORITHM])
        username: str = payload.get("sub")
        if username is None:
            raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Invalid token")
        return username
    except JWTError:
        raise HTTPException(status_code=status.HTTP_401_UNAUTHORIZED, detail="Could not validate credentials")

# ----------------- API Routes -----------------

@app.post("/api/auth/login", response_model=TokenResponse)
async def login(credentials: LoginRequest):
    username = credentials.username
    password = credentials.password
    
    # 1. Mock Login Fallback
    if username == "24MIC7183" and password == "student123":
        logger.info("Mock user logged in successfully.")
        # Ensure preference exists
        pref_collection = get_collection("preferences")
        existing_pref = await pref_collection.find_one({"username": username})
        if not existing_pref:
            await pref_collection.update_one(
                {"username": username},
                {"$set": {"theme": "dark", "target_cgpa": 8.5, "attendance_threshold": 75, "notifications_enabled": True}},
                upsert=True
            )
        
        # Ensure dashboard data is cached
        dash_collection = get_collection("dashboard_cache")
        await dash_collection.update_one(
            {"username": username},
            {
                "$set": {
                    "profile": MOCK_PROFILE.dict(),
                    "attendance": MOCK_ATTENDANCE.dict(),
                    "timetable": [t.dict() for t in MOCK_TIMETABLE],
                    "exams": [e.dict() for e in MOCK_EXAMS],
                    "performance": MOCK_PERFORMANCE.dict(),
                    "updated_at": datetime.datetime.utcnow().isoformat()
                }
            },
            upsert=True
        )
        
        token = create_access_token({"sub": username})
        return TokenResponse(access_token=token, username=username)

    # 2. Live VTOP Login using vitap-vtop-client
    if not HAS_VTOP_CLIENT:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED, 
            detail="Scraper client not installed. Use 24MIC7183/student123 for mock access."
        )

    try:
        async with VtopClient(username, password) as client:
            # Successfully authenticated, scrape basic details
            profile_data = await client.get_profile()
            attendance_data = await client.get_attendance()
            timetable_data = await client.get_timetable()
            
            # Map scraped profile data to Pydantic
            # Handling keys dynamically based on client response structure
            profile = StudentProfile(
                name=profile_data.get("name", "VTOP Student"),
                reg_no=username,
                branch=profile_data.get("branch", "N/A"),
                school=profile_data.get("school", "N/A"),
                mentor_name=profile_data.get("mentor_name", "N/A"),
                mentor_email=profile_data.get("mentor_email", None),
                photo_url=profile_data.get("photo_url", None)
            )

            # Map attendance
            subjects_list = []
            for item in attendance_data.get("subjects", []):
                subjects_list.append(SubjectAttendance(
                    code=item.get("code", "N/A"),
                    title=item.get("title", "N/A"),
                    type=item.get("type", "Theory"),
                    attended=item.get("attended", 0),
                    total=item.get("total", 0),
                    percentage=item.get("percentage", 0.0),
                    slots=item.get("slots", [])
                ))
            
            attendance = AttendanceResponse(
                subjects=subjects_list,
                overall_percentage=attendance_data.get("overall_percentage", 0.0)
            )

            # Map Timetable
            timetable_slots = []
            for slot in timetable_data.get("slots", []):
                timetable_slots.append(TimetableSlot(
                    day=slot.get("day", ""),
                    slot=slot.get("slot", ""),
                    time=slot.get("time", ""),
                    subject_code=slot.get("subject_code", ""),
                    subject_title=slot.get("subject_title", ""),
                    room=slot.get("room", "")
                ))

            # Fetch Marks & Exam Schedules if supported
            exams_list = []
            try:
                exams_data = await client.get_exam_schedule()
                for exam in exams_data.get("exams", []):
                    exams_list.append(ExamScheduleItem(
                        subject_code=exam.get("subject_code", ""),
                        subject_title=exam.get("subject_title", ""),
                        date=exam.get("date", ""),
                        time=exam.get("time", ""),
                        room=exam.get("room", ""),
                        session=exam.get("session", "")
                    ))
            except Exception:
                # Graceful fallback to mock exams if missing or failed
                exams_list = [e.dict() for e in MOCK_EXAMS]

            try:
                marks_data = await client.get_marks()
                # Parse marks...
                perf_marks = []
                for mark in marks_data.get("marks", []):
                    perf_marks.append(MarksDetail(
                        subject_code=mark.get("subject_code", ""),
                        subject_title=mark.get("subject_title", ""),
                        component=mark.get("component", "N/A"),
                        max_marks=mark.get("max_marks", 100),
                        scored_marks=mark.get("scored_marks", 0),
                        weightage=mark.get("weightage", None)
                    ))
                cgpa = marks_data.get("cgpa", 8.0)
                gpas = [GPAInfo(**g) for g in marks_data.get("gpa_history", [])]
            except Exception:
                perf_marks = MOCK_PERFORMANCE.marks_distribution
                cgpa = 8.0
                gpas = [GPAInfo(semester="Fall Sem 24-25", gpa=8.0, credits=20)]

            performance = PerformanceResponse(
                cgpa=cgpa,
                total_credits=sum([g.credits for g in gpas]),
                gpa_history=gpas,
                marks_distribution=perf_marks
            )

            # Update cache
            dash_collection = get_collection("dashboard_cache")
            await dash_collection.update_one(
                {"username": username},
                {
                    "$set": {
                        "profile": profile.dict(),
                        "attendance": attendance.dict(),
                        "timetable": [t.dict() for t in timetable_slots],
                        "exams": [e.dict() for e in exams_list],
                        "performance": performance.dict(),
                        "updated_at": datetime.datetime.utcnow().isoformat()
                    }
                },
                upsert=True
            )

            # Ensure default preferences
            pref_collection = get_collection("preferences")
            existing_pref = await pref_collection.find_one({"username": username})
            if not existing_pref:
                await pref_collection.update_one(
                    {"username": username},
                    {"$set": {"theme": "dark", "target_cgpa": 8.0, "attendance_threshold": 75, "notifications_enabled": True}},
                    upsert=True
                )

            token = create_access_token({"sub": username})
            return TokenResponse(access_token=token, username=username)

    except VtopLoginError:
        raise HTTPException(status_code=401, detail="Invalid VTOP credentials")
    except Exception as e:
        logger.error(f"Scraper error: {e}")
        raise HTTPException(status_code=500, detail=f"VTOP Scraping failed: {str(e)}")


@app.get("/api/student/dashboard", response_model=DashboardResponse)
async def get_dashboard(username: str = Depends(get_current_user)):
    dash_collection = get_collection("dashboard_cache")
    pref_collection = get_collection("preferences")
    
    cache_data = await dash_collection.find_one({"username": username})
    pref_data = await pref_collection.find_one({"username": username})

    if not cache_data:
        raise HTTPException(status_code=404, detail="Dashboard cache not found. Please log in again.")

    # Format preferences
    prefs = UserPreferences(
        theme=pref_data.get("theme", "dark") if pref_data else "dark",
        target_cgpa=pref_data.get("target_cgpa", 8.5) if pref_data else 8.5,
        attendance_threshold=pref_data.get("attendance_threshold", 75) if pref_data else 75,
        notifications_enabled=pref_data.get("notifications_enabled", True) if pref_data else True
    )

    return DashboardResponse(
        profile=StudentProfile(**cache_data["profile"]),
        attendance=AttendanceResponse(**cache_data["attendance"]),
        timetable=[TimetableSlot(**t) for t in cache_data["timetable"]],
        exams=[ExamScheduleItem(**e) for e in cache_data["exams"]],
        performance=PerformanceResponse(**cache_data["performance"]),
        preferences=prefs
    )


@app.post("/api/student/preferences", response_model=UserPreferences)
async def update_preferences(req: UpdatePreferencesRequest, username: str = Depends(get_current_user)):
    pref_collection = get_collection("preferences")
    
    update_data = {}
    if req.theme is not None:
        update_data["theme"] = req.theme
    if req.target_cgpa is not None:
        update_data["target_cgpa"] = req.target_cgpa
    if req.attendance_threshold is not None:
        update_data["attendance_threshold"] = req.attendance_threshold
    if req.notifications_enabled is not None:
        update_data["notifications_enabled"] = req.notifications_enabled

    await pref_collection.update_one(
        {"username": username},
        {"$set": update_data},
        upsert=True
    )

    updated_pref = await pref_collection.find_one({"username": username})
    return UserPreferences(
        theme=updated_pref.get("theme", "dark"),
        target_cgpa=updated_pref.get("target_cgpa", 8.5),
        attendance_threshold=updated_pref.get("attendance_threshold", 75),
        notifications_enabled=updated_pref.get("notifications_enabled", True)
    )

# ----------------- Exporter Endpoints -----------------

@app.get("/api/export/pdf")
async def export_pdf(username: str = Depends(get_current_user)):
    dash_collection = get_collection("dashboard_cache")
    cache_data = await dash_collection.find_one({"username": username})
    
    if not cache_data:
        raise HTTPException(status_code=404, detail="Cache data not found")

    profile = cache_data["profile"]
    attendance = cache_data["attendance"]

    buffer = io.BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter, rightMargin=36, leftMargin=36, topMargin=36, bottomMargin=36)
    story = []

    # Palette
    primary_color = colors.HexColor("#3b82f6") # Blue 500
    dark_neutral = colors.HexColor("#1e293b")

    # Typography
    styles = getSampleStyleSheet()
    title_style = ParagraphStyle(
        "TitleStyle",
        parent=styles["Heading1"],
        fontName="Helvetica-Bold",
        fontSize=22,
        textColor=primary_color,
        spaceAfter=15
    )
    meta_style = ParagraphStyle(
        "MetaStyle",
        parent=styles["Normal"],
        fontSize=10,
        textColor=dark_neutral,
        spaceAfter=5
    )
    section_title = ParagraphStyle(
        "SectionTitle",
        parent=styles["Heading2"],
        fontSize=14,
        textColor=primary_color,
        spaceBefore=15,
        spaceAfter=10
    )

    story.append(Paragraph("VTOP Companion - Student Academic Report", title_style))
    story.append(Paragraph(f"<b>Name:</b> {profile['name']}", meta_style))
    story.append(Paragraph(f"<b>Registration Number:</b> {profile['reg_no']}", meta_style))
    story.append(Paragraph(f"<b>School & Branch:</b> {profile['branch']} ({profile['school']})", meta_style))
    story.append(Paragraph(f"<b>Report Generated:</b> {datetime.datetime.now().strftime('%Y-%m-%d %H:%M:%S')}", meta_style))
    story.append(Spacer(1, 15))

    # Attendance Title
    story.append(Paragraph("Attendance Summary", section_title))
    
    # Table headers
    table_data = [["Subject Code", "Subject Name", "Attended", "Total Classes", "Percentage"]]
    for sub in attendance["subjects"]:
        table_data.append([
            sub["code"],
            sub["title"],
            str(sub["attended"]),
            str(sub["total"]),
            f"{sub['percentage']}%"
        ])
    
    t = Table(table_data, colWidths=[80, 260, 60, 80, 60])
    t.setStyle(TableStyle([
        ('BACKGROUND', (0,0), (-1,0), primary_color),
        ('TEXTCOLOR', (0,0), (-1,0), colors.white),
        ('ALIGN', (0,0), (-1,-1), 'LEFT'),
        ('BOTTOMPADDING', (0,0), (-1,0), 6),
        ('TOPPADDING', (0,0), (-1,0), 6),
        ('ROWBACKGROUNDS', (0,1), (-1,-1), [colors.HexColor("#f8fafc"), colors.white]),
        ('GRID', (0,0), (-1,-1), 0.5, colors.HexColor("#e2e8f0")),
        ('FONTNAME', (0,0), (-1,0), 'Helvetica-Bold'),
        ('FONTSIZE', (0,0), (-1,-1), 9),
    ]))
    
    story.append(t)
    story.append(Spacer(1, 10))
    story.append(Paragraph(f"<b>Overall Attendance:</b> {attendance['overall_percentage']}%", meta_style))

    # Build PDF
    doc.build(story)
    buffer.seek(0)
    
    return StreamingResponse(
        buffer, 
        media_type="application/pdf", 
        headers={"Content-Disposition": "attachment; filename=vtop_academic_report.pdf"}
    )


@app.get("/api/export/excel")
async def export_excel(username: str = Depends(get_current_user)):
    dash_collection = get_collection("dashboard_cache")
    cache_data = await dash_collection.find_one({"username": username})
    
    if not cache_data:
        raise HTTPException(status_code=404, detail="Cache data not found")

    profile = cache_data["profile"]
    performance = cache_data["performance"]

    wb = openpyxl.Workbook()
    
    # Sheet 1: Academic Profile & GPA
    ws1 = wb.active
    ws1.title = "Academic Profile"
    
    # Styles
    font_bold = Font(name="Calibri", size=11, bold=True)
    header_fill = PatternFill(start_color="3B82F6", end_color="3B82F6", fill_type="solid")
    header_font = Font(name="Calibri", size=11, bold=True, color="FFFFFF")
    
    ws1["A1"] = "Student Name"
    ws1["A1"].font = font_bold
    ws1["B1"] = profile["name"]
    ws1["A2"] = "Reg No"
    ws1["A2"].font = font_bold
    ws1["B2"] = profile["reg_no"]
    ws1["A3"] = "CGPA"
    ws1["A3"].font = font_bold
    ws1["B3"] = performance["cgpa"]
    
    # GPA History Table
    ws1["A5"] = "Semester"
    ws1["B5"] = "GPA"
    ws1["C5"] = "Credits"
    
    for col in ["A5", "B5", "C5"]:
        ws1[col].fill = header_fill
        ws1[col].font = header_font
        
    row_idx = 6
    for gpa_info in performance["gpa_history"]:
        ws1.cell(row=row_idx, column=1, value=gpa_info["semester"])
        ws1.cell(row=row_idx, column=2, value=gpa_info["gpa"])
        ws1.cell(row=row_idx, column=3, value=gpa_info["credits"])
        row_idx += 1
        
    # Sheet 2: Marks Distribution
    ws2 = wb.create_sheet(title="Marks Distribution")
    ws2["A1"] = "Subject Code"
    ws2["B1"] = "Subject Title"
    ws2["C1"] = "Component"
    ws2["D1"] = "Scored Marks"
    ws2["E1"] = "Max Marks"
    
    for col in ["A1", "B1", "C1", "D1", "E1"]:
        ws2[col].fill = header_fill
        ws2[col].font = header_font
        
    row_idx = 2
    for mark in performance["marks_distribution"]:
        ws2.cell(row=row_idx, column=1, value=mark["subject_code"])
        ws2.cell(row=row_idx, column=2, value=mark["subject_title"])
        ws2.cell(row=row_idx, column=3, value=mark["component"])
        ws2.cell(row=row_idx, column=4, value=mark["scored_marks"])
        ws2.cell(row=row_idx, column=5, value=mark["max_marks"])
        row_idx += 1

    buffer = io.BytesIO()
    wb.save(buffer)
    buffer.seek(0)

    return StreamingResponse(
        buffer,
        media_type="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        headers={"Content-Disposition": "attachment; filename=vtop_marks_report.xlsx"}
    )
