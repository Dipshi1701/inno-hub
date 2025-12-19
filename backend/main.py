"""
FastAPI application entry point
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from backend.routes import login, user, permissions


app = FastAPI(
    title="Inno Hub API",
    description="Backend API for Inno Hub application",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5174", "http://127.0.0.1:5174", "http://localhost:5173", "http://127.0.0.1:5173","https://api.innovation.alphanumeric.ai","https://innovation.alphanumeric.ai"],
      # Vite default ports
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(login.router, prefix="/api", tags=["Authentication"])
app.include_router(user.router, prefix="/api", tags=["Users"])
app.include_router(permissions.router, prefix="/api", tags=["Permissions"])

@app.get("/")
async def root():
    """Root endpoint"""
    return {"message": "Inno Hub API is running"}

@app.get("/health")
async def health():
    """Health check endpoint"""
    return {"status": "healthy"}

