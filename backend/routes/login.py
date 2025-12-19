from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from backend.data.models import get_user_by_username, verify_password

router = APIRouter()

class LoginRequest(BaseModel):
    username: str
    password: str

class LoginResponse(BaseModel):
    success: bool
    user: dict = None
    error: str = None

@router.post("/login", response_model=LoginResponse)
async def login(request: LoginRequest):
    """
    Authenticate user and return user information
    """
    username = request.username
    password = request.password
    
    # Verify credentials
    if not verify_password(username, password):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    # Get user data (without password)
    user = get_user_by_username(username)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    # Return user data without password
    user_data = {
        "username": user["username"],
        "role": user["role"],
        "name": user["name"],
        "id": user["id"]
    }
    
    return {
        "success": True,
        "user": user_data
    }












