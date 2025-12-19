from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from backend.data.models import get_user_by_id

router = APIRouter()

class UserResponse(BaseModel):
    success: bool
    user: dict = None
    error: str = None

@router.get("/user", response_model=UserResponse)
async def get_user(id: int = Query(..., description="User ID")):
    """
    Get user information by ID
    """
    user = get_user_by_id(id)
    
    if not user:
        raise HTTPException(status_code=404, detail=f"User not found with ID: {id}")
    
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












