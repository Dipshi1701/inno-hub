from fastapi import APIRouter, HTTPException, Query
from pydantic import BaseModel
from backend.data.models import get_permissions_by_role

router = APIRouter()

class PermissionsResponse(BaseModel):
    success: bool
    routes: list = None
    tags: list = None
    error: str = None

@router.get("/permissions", response_model=PermissionsResponse)
async def get_permissions(role: str = Query(..., description="User role")):
    """
    Get permissions (routes and tags) for a given role
    """
    permissions = get_permissions_by_role(role)
    
    if not permissions:
        raise HTTPException(status_code=404, detail=f"Permissions not found for role: {role}")
    
    return {
        "success": True,
        "routes": permissions["routes"],
        "tags": permissions["tags"]
    }












