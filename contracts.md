# Brilia.ai API Contracts

## Overview
This document outlines the API contracts between frontend and backend for the Brilia.ai platform.

## Authentication

### Emergent Google OAuth Integration
- **Flow**: User clicks login → redirects to Emergent Auth → returns with session_id → exchange for session_token
- **Session Token Storage**: httpOnly cookie, 7-day expiry
- **User Roles**: `student` or `professor` (stored in user document)

### Auth Endpoints

**POST /api/auth/session**
- Exchange session_id for user data and session_token
- Headers: `X-Session-ID: {session_id}`
- Response:
```json
{
  "id": "user-123",
  "email": "user@university.edu",
  "name": "John Doe",
  "picture": "https://...",
  "session_token": "token_xyz",
  "role": "student|professor"
}
```

**GET /api/auth/me**
- Get current user info
- Headers: `Authorization: Bearer {session_token}` OR Cookie: `session_token`
- Response: Same as above (without session_token)

**POST /api/auth/logout**
- Clear session
- Headers: `Authorization: Bearer {session_token}` OR Cookie
- Response: `{"message": "Logged out"}`

## User Management

### MongoDB Collections

**users**
```json
{
  "_id": "user-123",
  "email": "user@university.edu",
  "name": "John Doe",
  "picture": "https://...",
  "role": "student|professor",
  "created_at": "2025-01-01T00:00:00Z"
}
```

**user_sessions**
```json
{
  "user_id": "user-123",
  "session_token": "token_xyz",
  "expires_at": "2025-01-08T00:00:00Z",
  "created_at": "2025-01-01T00:00:00Z"
}
```

## Course Management

### Endpoints

**GET /api/courses**
- Get all courses (filtered by professor_id for professors, enrolled courses for students)
- Headers: Auth required
- Response:
```json
[
  {
    "id": "course-1",
    "professor_id": "user-1",
    "professor_name": "Dr. Sarah Chen",
    "name": "Introduction to Computer Science",
    "description": "Learn the fundamentals...",
    "materials": [
      {
        "id": "mat-1",
        "title": "Lecture 1: Variables",
        "type": "pdf|text",
        "content": "Full text content...",
        "uploaded_at": "2025-01-01T00:00:00Z"
      }
    ],
    "created_at": "2025-01-01T00:00:00Z",
    "student_count": 45
  }
]
```

**POST /api/courses**
- Create new course (professor only)
- Body:
```json
{
  "name": "Course Name",
  "description": "Course description"
}
```
- Response: Created course object

**POST /api/courses/{course_id}/materials**
- Upload course materials (professor only)
- Content-Type: multipart/form-data
- Body: file upload (PDF, DOCX, TXT, PPTX)
- Response:
```json
{
  "id": "mat-1",
  "title": "Extracted from filename",
  "type": "pdf",
  "content": "Extracted text content",
  "uploaded_at": "2025-01-01T00:00:00Z"
}
```

### MongoDB Collection

**courses**
```json
{
  "_id": "course-1",
  "professor_id": "user-1",
  "name": "Introduction to Computer Science",
  "description": "Learn the fundamentals...",
  "materials": [
    {
      "id": "mat-1",
      "title": "Lecture 1: Variables",
      "type": "pdf",
      "content": "Full text content for AI context",
      "uploaded_at": "2025-01-01T00:00:00Z"
    }
  ],
  "created_at": "2025-01-01T00:00:00Z"
}
```

## Chat & AI Teaching Assistant

### Endpoints

**GET /api/chat/history/{course_id}**
- Get chat history for current student in a course
- Headers: Auth required (student)
- Response:
```json
{
  "id": "chat-1",
  "student_id": "user-2",
  "course_id": "course-1",
  "messages": [
    {
      "role": "user|assistant",
      "content": "Message content",
      "timestamp": "2025-01-01T12:00:00Z"
    }
  ],
  "created_at": "2025-01-01T00:00:00Z"
}
```

**POST /api/chat/message**
- Send message to AI teaching assistant
- Body:
```json
{
  "course_id": "course-1",
  "message": "Can you explain variables?"
}
```
- Response:
```json
{
  "role": "assistant",
  "content": "AI response based on course materials and student history",
  "timestamp": "2025-01-01T12:00:05Z"
}
```

### AI Integration Logic
1. Retrieve student's chat history for personalization
2. Retrieve course materials for context
3. Build prompt:
   - System: "You are Brilia, an AI teaching assistant. Explain concepts clearly, adapt to the student's learning style..."
   - Context: Course materials content
   - Student History: Previous questions/answers
   - Current Question: New student message
4. Call OpenAI GPT-4o using emergentintegrations library
5. Store message exchange in chat_history
6. Update analytics (confusion tracking)

### MongoDB Collection

**chat_history**
```json
{
  "_id": "chat-1",
  "student_id": "user-2",
  "course_id": "course-1",
  "messages": [
    {
      "role": "user",
      "content": "Can you explain variables?",
      "timestamp": "2025-01-01T12:00:00Z"
    },
    {
      "role": "assistant",
      "content": "Great question! A variable is like...",
      "timestamp": "2025-01-01T12:00:05Z"
    }
  ],
  "created_at": "2025-01-01T00:00:00Z",
  "updated_at": "2025-01-01T12:00:05Z"
}
```

## Analytics (Professor Dashboard)

### Endpoints

**GET /api/analytics/{course_id}**
- Get analytics for a course (professor only)
- Headers: Auth required
- Response:
```json
{
  "total_questions": 234,
  "active_students": 38,
  "avg_response_time": "2.3s",
  "confusion_trends": [
    {
      "concept": "Pointers and Memory Management",
      "struggle_count": 45,
      "percentage": 78,
      "recent_questions": [
        "What is a pointer?",
        "How does memory allocation work?"
      ]
    }
  ],
  "student_progress": [
    {
      "student_id": "user-2",
      "student_name": "Alex Johnson",
      "questions_asked": 23,
      "topics_mastered": 8,
      "avg_understanding_score": 85,
      "last_active": "2 hours ago"
    }
  ]
}
```

### Confusion Tracking Logic
1. When AI responds, analyze the conversation
2. Extract the main concept being discussed
3. Track if student asks follow-up questions (indicates struggle)
4. Increment struggle_count for that concept
5. Store in analytics collection

### MongoDB Collection

**analytics**
```json
{
  "_id": "analytics-course-1",
  "course_id": "course-1",
  "confusion_trends": {
    "Pointers and Memory Management": {
      "count": 45,
      "questions": ["What is a pointer?", "How does memory work?"]
    }
  },
  "student_metrics": {
    "user-2": {
      "questions_count": 23,
      "topics": ["variables", "loops", "functions"],
      "last_active": "2025-01-01T12:00:00Z"
    }
  },
  "updated_at": "2025-01-01T12:00:00Z"
}
```

## File Upload & Processing

### Material Upload Flow
1. Professor uploads file (PDF, DOCX, TXT, PPTX)
2. Backend extracts text content:
   - PDF: Use PyPDF2 or pdfplumber
   - DOCX: Use python-docx
   - TXT: Direct read
   - PPTX: Use python-pptx
3. Store extracted text in `materials.content`
4. This content becomes AI context

### Dependencies Needed
```
pip install PyPDF2 python-docx python-pptx pdfplumber
```

## Mock Data Replacement

### Current Mock Data (mockData.js)
- `mockUsers`: 2 users (1 professor, 1 student)
- `mockCourses`: 2 courses with materials
- `mockChatHistory`: Sample conversation
- `mockAnalytics`: Sample analytics data

### Backend Integration Steps
1. Replace `mockUsers` → Auth endpoints
2. Replace `mockCourses` → GET /api/courses
3. Replace `mockChatHistory` → GET /api/chat/history
4. Replace `simulateAIResponse` → POST /api/chat/message with real GPT-4o
5. Replace `mockAnalytics` → GET /api/analytics

## Environment Variables

### Backend .env
```
MONGO_URL=mongodb://localhost:27017/
DB_NAME=brilia_db
EMERGENT_LLM_KEY=sk-emergent-7F6984fC5D1Cf9a435
```

## Testing Checklist

### Auth Flow
- [ ] Google OAuth login works
- [ ] Session token stored in cookie
- [ ] Auth middleware validates token
- [ ] Logout clears session

### Professor Features
- [ ] Create course
- [ ] Upload materials (PDF extraction works)
- [ ] View analytics
- [ ] See confusion trends
- [ ] View student progress

### Student Features
- [ ] View enrolled courses
- [ ] Chat with AI assistant
- [ ] AI provides personalized responses
- [ ] Chat history persists
- [ ] Course materials used as context

### AI Teaching Assistant
- [ ] GPT-4o integration works
- [ ] Context includes course materials
- [ ] Responses are personalized based on history
- [ ] Adaptive explanations
- [ ] Confusion tracking updates analytics

## Notes
- All timestamps should be timezone-aware (UTC)
- File uploads should have size limits (e.g., 10MB)
- AI responses should have timeout handling
- Rate limiting for API endpoints
- Error handling for missing materials
- Graceful degradation if AI service fails
