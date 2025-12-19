"""
Data models and database structure for AlphaOne API
"""
from typing import List, Dict, Optional

# User database
USERS = [
    {"username": "employee", "password": "1234", "role": "Basic User", "name": "Employee (Basic)", "id": 1},
    {"username": "sandrina", "password": "1234", "role": "Manager", "name": "Sandrina Clemente", "id": 2},
    {"username": "reginald", "password": "1234", "role": "Manager", "name": "Reginald Poloni", "id": 3},
    {"username": "joao", "password": "1234", "role": "Admin", "name": "Joao Santos", "id": 4},
    {"username": "patricia", "password": "1234", "role": "Compliance Officer", "name": "Patricia Ferreira", "id": 5},
    {"username": "stephen", "password": "1234", "role": "Trainer", "name": "Stephen Mathews", "id": 6},
    {"username": "dipshi", "password": "1234", "role": "R&D / Innovation", "name": "Dipshi Jayaswal", "id": 7},
    {"username": "leon", "password": "1234", "role": "R&D / Innovation", "name": "Leon Dias", "id": 8},
    {"username": "itops", "password": "1234", "role": "IT Operations", "name": "IT Operations", "id": 9},
]

TAGS = ["Approved", "In Review", "Internal Only", "Restricted", "Legacy", "Experimental"]

# Permissions database
PERMISSIONS: Dict[str, Dict[str, List[str]]] = {
    "Basic User": {
        "tags": ["Approved"],
        "routes": ["Dashboard", "Tools", "Training"],
    },
    "Manager": {
        "tags": ["Approved", "In Review"],
        "routes": ["Dashboard", "Tools", "Demos", "Training", "Access", "Compliance"]
    },
    "Admin": {
        "tags": TAGS,
        "routes": ["Dashboard", "Tools", "Demos", "Compliance", "Training", "Access"],
    },
    "Compliance Officer": {
        "tags": TAGS,
        "routes": ["Dashboard", "Compliance", "Tools"],
    },
    "Trainer": {
        "tags": ["Approved", "Experimental"],
        "routes": ["Dashboard", "Tools", "Demos", "Training"],
    },
    "R&D / Innovation": {
        "tags": ["Approved", "Internal Only", "Experimental", "Legacy"],
        "routes": ["Dashboard", "Tools", "Demos"],
    },
    "IT Operations": {
        "tags": TAGS,
        "routes": ["Dashboard", "Tools", "Demos", "Compliance", "Training", "Access"],
    },
}

def get_user_by_username(username: str) -> Optional[Dict]:
    """Get user by username"""
    for user in USERS:
        if user["username"] == username:
            return user
    return None

def get_user_by_id(user_id: int) -> Optional[Dict]:
    """Get user by ID"""
    for user in USERS:
        if user["id"] == user_id:
            return user
    return None

def verify_password(username: str, password: str) -> bool:
    """Verify user password"""
    user = get_user_by_username(username)
    if user and user["password"] == password:
        return True
    return False

def get_permissions_by_role(role: str) -> Optional[Dict[str, List[str]]]:
    """Get permissions for a role"""
    return PERMISSIONS.get(role)



