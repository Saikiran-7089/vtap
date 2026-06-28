from pydantic import BaseModel, Field
from typing import List, Dict, Any, Optional

class LoginRequest(BaseModel):
    username: str = Field(..., example="24MIC7183")
    password: str = Field(..., example="student123")

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    username: str

class UserPreferences(BaseModel):
    theme: str = "dark"
    target_cgpa: float = 8.5
    attendance_threshold: int = 75
    notifications_enabled: bool = True

class UpdatePreferencesRequest(BaseModel):
    theme: Optional[str] = None
    target_cgpa: Optional[float] = None
    attendance_threshold: Optional[int] = None
    notifications_enabled: Optional[bool] = None

class SubjectAttendance(BaseModel):
    code: str
    title: str
    type: str  # e.g., Theory, Lab
    attended: int
    total: int
    percentage: float
    slots: List[str] = []

class AttendanceResponse(BaseModel):
    subjects: List[SubjectAttendance]
    overall_percentage: float

class MarksDetail(BaseModel):
    subject_code: str
    subject_title: str
    component: str  # e.g., CAT1, CAT2, FAT
    max_marks: float
    scored_marks: float
    weightage: Optional[float] = None

class GPAInfo(BaseModel):
    semester: str
    gpa: float
    credits: int

class PerformanceResponse(BaseModel):
    cgpa: float
    total_credits: int
    gpa_history: List[GPAInfo]
    marks_distribution: List[MarksDetail]

class TimetableSlot(BaseModel):
    day: str  # Monday, Tuesday, etc.
    slot: str  # e.g., A1, B2
    time: str  # e.g., 08:00 AM - 08:50 AM
    subject_code: str
    subject_title: str
    room: str

class ExamScheduleItem(BaseModel):
    subject_code: str
    subject_title: str
    date: str
    time: str
    room: str
    session: str  # e.g., FN, AN

class StudentProfile(BaseModel):
    name: str
    reg_no: str
    branch: str
    school: str
    mentor_name: str
    mentor_email: Optional[str] = None
    photo_url: Optional[str] = None

class DashboardResponse(BaseModel):
    profile: StudentProfile
    attendance: AttendanceResponse
    timetable: List[TimetableSlot]
    exams: List[ExamScheduleItem]
    performance: PerformanceResponse
    preferences: UserPreferences
