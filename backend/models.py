from pydantic import BaseModel, Field
from typing import List, Optional, Dict
from datetime import datetime
import uuid

# User Models
class User(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), alias="_id")
    email: str
    name: str
    picture: str
    role: str = "student"  # student or professor
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        populate_by_name = True
        json_encoders = {datetime: lambda v: v.isoformat()}

class UserSession(BaseModel):
    user_id: str
    session_token: str
    expires_at: datetime
    created_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {datetime: lambda v: v.isoformat()}

# Course Models
class CourseMaterial(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    type: str  # pdf, docx, txt, pptx
    content: str  # Extracted text content
    uploaded_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {datetime: lambda v: v.isoformat()}

class Course(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), alias="_id")
    professor_id: str
    professor_name: str = ""
    name: str
    description: str
    materials: List[CourseMaterial] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    student_count: int = 0
    
    class Config:
        populate_by_name = True
        json_encoders = {datetime: lambda v: v.isoformat()}

class CourseCreate(BaseModel):
    name: str
    description: str

# Chat Models
class ChatMessage(BaseModel):
    role: str  # user or assistant
    content: str
    timestamp: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        json_encoders = {datetime: lambda v: v.isoformat()}

class ChatHistory(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), alias="_id")
    student_id: str
    course_id: str
    messages: List[ChatMessage] = []
    created_at: datetime = Field(default_factory=datetime.utcnow)
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        populate_by_name = True
        json_encoders = {datetime: lambda v: v.isoformat()}

class ChatMessageRequest(BaseModel):
    course_id: str
    message: str

# Analytics Models
class ConfusionTrend(BaseModel):
    concept: str
    struggle_count: int = 0
    percentage: int = 0
    recent_questions: List[str] = []

class StudentProgress(BaseModel):
    student_id: str
    student_name: str
    questions_asked: int = 0
    topics_mastered: int = 0
    avg_understanding_score: int = 0
    last_active: str = "Never"

class Analytics(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()), alias="_id")
    course_id: str
    total_questions: int = 0
    active_students: int = 0
    avg_response_time: str = "0s"
    confusion_trends: List[ConfusionTrend] = []
    student_progress: List[StudentProgress] = []
    updated_at: datetime = Field(default_factory=datetime.utcnow)
    
    class Config:
        populate_by_name = True
        json_encoders = {datetime: lambda v: v.isoformat()}