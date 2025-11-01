from fastapi import FastAPI, APIRouter, HTTPException, UploadFile, File, Depends, Header, Cookie, Response
from fastapi.responses import JSONResponse
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from typing import Optional, List
from datetime import datetime, timezone

# Import models and utilities
from models import (
    User, Course, CourseCreate, CourseMaterial, 
    ChatHistory, ChatMessage, ChatMessageRequest,
    Analytics, ConfusionTrend, StudentProgress
)
from auth_utils import (
    exchange_session_id, save_session, get_current_user, 
    delete_session, require_role
)
from file_processor import process_file
from ai_service import BriliaAIService

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Initialize AI service
ai_service = BriliaAIService()

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# ==================== AUTH ENDPOINTS ====================

@api_router.post("/auth/session")
async def create_session(
    session_id: str = Header(..., alias="X-Session-ID"),
    role: str = "student"
):
    """Exchange session_id for user data and create session"""
    try:
        # Exchange session_id for user data
        user_data = await exchange_session_id(session_id)
        
        # Save user and session to database
        user = await save_session(db, user_data, role)
        
        # Return user data with session token
        response_data = {
            "id": user.id,
            "email": user.email,
            "name": user.name,
            "picture": user.picture,
            "role": user.role,
            "session_token": user_data["session_token"]
        }
        
        # Set cookie
        response = JSONResponse(content=response_data)
        response.set_cookie(
            key="session_token",
            value=user_data["session_token"],
            httponly=True,
            secure=True,
            samesite="none",
            max_age=7 * 24 * 60 * 60,  # 7 days
            path="/"
        )
        
        return response
        
    except Exception as e:
        logger.error(f"Session creation failed: {str(e)}")
        raise HTTPException(status_code=401, detail=str(e))

@api_router.get("/auth/me")
async def get_me(
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Get current user info"""
    user = await get_current_user(db, authorization, session_token)
    return {
        "id": user.id,
        "email": user.email,
        "name": user.name,
        "picture": user.picture,
        "role": user.role
    }

@api_router.post("/auth/logout")
async def logout(
    response: Response,
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Logout and clear session"""
    token = session_token or (authorization.split(" ")[1] if authorization else None)
    
    if token:
        await delete_session(db, token)
    
    # Clear cookie
    response.delete_cookie(key="session_token", path="/")
    
    return {"message": "Logged out successfully"}

# ==================== COURSE ENDPOINTS ====================

@api_router.get("/courses")
async def get_courses(
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Get all courses for current user"""
    user = await get_current_user(db, authorization, session_token)
    
    if user.role == "professor":
        # Get courses created by this professor
        courses = await db.courses.find({"professor_id": user.id}).to_list(1000)
    else:
        # For students, get all courses (in real app, filter by enrollment)
        courses = await db.courses.find().to_list(1000)
    
    # Convert to Course models
    return [Course(**course).dict() for course in courses]

@api_router.post("/courses")
async def create_course(
    course_data: CourseCreate,
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Create new course (professors only)"""
    user = await get_current_user(db, authorization, session_token)
    await require_role(user, "professor")
    
    # Create course
    course = Course(
        professor_id=user.id,
        professor_name=user.name,
        name=course_data.name,
        description=course_data.description
    )
    
    await db.courses.insert_one(course.dict(by_alias=True))
    
    # Initialize analytics for this course
    analytics = Analytics(course_id=course.id)
    await db.analytics.insert_one(analytics.dict(by_alias=True))
    
    return course.dict()

@api_router.post("/courses/{course_id}/materials")
async def upload_material(
    course_id: str,
    file: UploadFile = File(...),
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Upload course material (professors only)"""
    user = await get_current_user(db, authorization, session_token)
    await require_role(user, "professor")
    
    # Check if course exists and belongs to professor
    course = await db.courses.find_one({"_id": course_id, "professor_id": user.id})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Read file content
    file_content = await file.read()
    
    # Process file and extract text
    try:
        file_type, extracted_text = process_file(file.filename, file_content)
    except Exception as e:
        raise HTTPException(status_code=400, detail=str(e))
    
    # Create material object
    material = CourseMaterial(
        title=file.filename,
        type=file_type,
        content=extracted_text
    )
    
    # Add material to course
    await db.courses.update_one(
        {"_id": course_id},
        {"$push": {"materials": material.dict()}}
    )
    
    return material.dict()

# ==================== CHAT ENDPOINTS ====================

@api_router.get("/chat/history/{course_id}")
async def get_chat_history(
    course_id: str,
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Get chat history for student in a course"""
    user = await get_current_user(db, authorization, session_token)
    
    # Find or create chat history
    chat = await db.chat_history.find_one({
        "student_id": user.id,
        "course_id": course_id
    })
    
    if not chat:
        # Create new chat history
        chat_history = ChatHistory(
            student_id=user.id,
            course_id=course_id
        )
        await db.chat_history.insert_one(chat_history.dict(by_alias=True))
        return chat_history.dict()
    
    return ChatHistory(**chat).dict()

@api_router.post("/chat/message")
async def send_message(
    message_data: ChatMessageRequest,
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Send message to AI teaching assistant"""
    user = await get_current_user(db, authorization, session_token)
    
    # Get course and materials
    course = await db.courses.find_one({"_id": message_data.course_id})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Get or create chat history
    chat = await db.chat_history.find_one({
        "student_id": user.id,
        "course_id": message_data.course_id
    })
    
    if not chat:
        chat_history = ChatHistory(
            student_id=user.id,
            course_id=message_data.course_id
        )
        chat_doc = chat_history.dict(by_alias=True)
        await db.chat_history.insert_one(chat_doc)
        chat = chat_doc
    else:
        chat_history = ChatHistory(**chat)
    
    # Add user message
    user_message = ChatMessage(
        role="user",
        content=message_data.message
    )
    
    # Generate AI response
    try:
        ai_response_text = await ai_service.generate_response(
            course_materials=course.get("materials", []),
            chat_history=chat_history.messages,
            current_question=message_data.message,
            student_name=user.name
        )
    except Exception as e:
        logger.error(f"AI response generation failed: {str(e)}")
        ai_response_text = "I apologize, but I'm having trouble generating a response right now. Please try again in a moment."
    
    assistant_message = ChatMessage(
        role="assistant",
        content=ai_response_text
    )
    
    # Update chat history
    await db.chat_history.update_one(
        {"_id": chat["_id"]},
        {
            "$push": {
                "messages": {
                    "$each": [user_message.dict(), assistant_message.dict()]
                }
            },
            "$set": {"updated_at": datetime.now(timezone.utc)}
        }
    )
    
    # Update analytics
    await update_analytics(
        course_id=message_data.course_id,
        student_id=user.id,
        student_name=user.name,
        question=message_data.message
    )
    
    return assistant_message.dict()

# ==================== ANALYTICS ENDPOINTS ====================

@api_router.get("/analytics/{course_id}")
async def get_analytics(
    course_id: str,
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
):
    """Get analytics for a course (professors only)"""
    user = await get_current_user(db, authorization, session_token)
    await require_role(user, "professor")
    
    # Check if course belongs to professor
    course = await db.courses.find_one({"_id": course_id, "professor_id": user.id})
    if not course:
        raise HTTPException(status_code=404, detail="Course not found")
    
    # Get analytics
    analytics = await db.analytics.find_one({"course_id": course_id})
    
    if not analytics:
        # Create initial analytics
        analytics_obj = Analytics(course_id=course_id)
        await db.analytics.insert_one(analytics_obj.dict(by_alias=True))
        return analytics_obj.dict()
    
    return Analytics(**analytics).dict()

# ==================== HELPER FUNCTIONS ====================

async def update_analytics(course_id: str, student_id: str, student_name: str, question: str):
    """Update analytics with new question"""
    # Extract concept from question
    concept = ai_service.extract_concept(question)
    
    # Get current analytics
    analytics = await db.analytics.find_one({"course_id": course_id})
    
    if not analytics:
        return
    
    analytics_obj = Analytics(**analytics)
    
    # Update total questions
    analytics_obj.total_questions += 1
    
    # Update confusion trends
    concept_found = False
    for trend in analytics_obj.confusion_trends:
        if trend.concept == concept:
            trend.struggle_count += 1
            if question not in trend.recent_questions:
                trend.recent_questions.append(question)
                if len(trend.recent_questions) > 5:
                    trend.recent_questions.pop(0)
            concept_found = True
            break
    
    if not concept_found:
        new_trend = ConfusionTrend(
            concept=concept,
            struggle_count=1,
            recent_questions=[question]
        )
        analytics_obj.confusion_trends.append(new_trend)
    
    # Calculate percentages (assuming 50 total students for demo)
    total_students = 50
    for trend in analytics_obj.confusion_trends:
        trend.percentage = min(int((trend.struggle_count / total_students) * 100), 100)
    
    # Update student progress
    student_found = False
    for progress in analytics_obj.student_progress:
        if progress.student_id == student_id:
            progress.questions_asked += 1
            progress.last_active = "Just now"
            student_found = True
            break
    
    if not student_found:
        new_progress = StudentProgress(
            student_id=student_id,
            student_name=student_name,
            questions_asked=1,
            topics_mastered=0,
            avg_understanding_score=75,
            last_active="Just now"
        )
        analytics_obj.student_progress.append(new_progress)
    
    # Update active students count
    analytics_obj.active_students = len(analytics_obj.student_progress)
    analytics_obj.avg_response_time = "2.3s"
    
    # Save updated analytics
    await db.analytics.update_one(
        {"course_id": course_id},
        {"$set": analytics_obj.dict(by_alias=True)}
    )

# ==================== BASIC ENDPOINTS ====================

@api_router.get("/")
async def root():
    return {"message": "Brilia.ai API - AI Teaching Assistant"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "service": "brilia-api"}

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
