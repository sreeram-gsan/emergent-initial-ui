import requests
from datetime import datetime, timedelta, timezone
from fastapi import HTTPException, Cookie, Header
from typing import Optional
from motor.motor_asyncio import AsyncIOMotorDatabase
from models import User

EMERGENT_AUTH_URL = "https://demobackend.emergentagent.com/auth/v1/env/oauth/session-data"

async def exchange_session_id(session_id: str) -> dict:
    """Exchange session_id for user data and session_token"""
    try:
        headers = {"X-Session-ID": session_id}
        response = requests.get(EMERGENT_AUTH_URL, headers=headers)
        response.raise_for_status()
        return response.json()
    except Exception as e:
        raise HTTPException(status_code=401, detail=f"Authentication failed: {str(e)}")

async def save_session(db: AsyncIOMotorDatabase, user_data: dict, role: str = "student") -> User:
    """Save or update user and session in database"""
    # Check if user exists
    existing_user = await db.users.find_one({"email": user_data["email"]})
    
    if existing_user:
        user = User(**existing_user)
    else:
        # Create new user
        user = User(
            id=user_data["id"],
            email=user_data["email"],
            name=user_data["name"],
            picture=user_data["picture"],
            role=role
        )
        await db.users.insert_one(user.dict(by_alias=True))
    
    # Save session
    session_data = {
        "user_id": user.id,
        "session_token": user_data["session_token"],
        "expires_at": datetime.now(timezone.utc) + timedelta(days=7),
        "created_at": datetime.now(timezone.utc)
    }
    await db.user_sessions.insert_one(session_data)
    
    return user

async def get_current_user(
    db: AsyncIOMotorDatabase,
    authorization: Optional[str] = Header(None),
    session_token: Optional[str] = Cookie(None)
) -> User:
    """Get current user from session token (cookie or header)"""
    token = None
    
    # Try to get token from cookie first
    if session_token:
        token = session_token
    # Fallback to Authorization header
    elif authorization and authorization.startswith("Bearer "):
        token = authorization.split(" ")[1]
    
    if not token:
        raise HTTPException(status_code=401, detail="Not authenticated")
    
    # Find session
    session = await db.user_sessions.find_one({"session_token": token})
    if not session:
        raise HTTPException(status_code=401, detail="Invalid session")
    
    # Check if session expired
    if session["expires_at"] < datetime.now(timezone.utc):
        await db.user_sessions.delete_one({"session_token": token})
        raise HTTPException(status_code=401, detail="Session expired")
    
    # Get user
    user_doc = await db.users.find_one({"_id": session["user_id"]})
    if not user_doc:
        raise HTTPException(status_code=404, detail="User not found")
    
    return User(**user_doc)

async def delete_session(db: AsyncIOMotorDatabase, token: str):
    """Delete user session"""
    await db.user_sessions.delete_one({"session_token": token})

async def require_role(user: User, required_role: str):
    """Check if user has required role"""
    if user.role != required_role:
        raise HTTPException(status_code=403, detail=f"Requires {required_role} role")