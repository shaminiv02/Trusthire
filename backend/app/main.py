from fastapi import FastAPI, Depends
from fastapi.middleware.cors import CORSMiddleware
from app.core.auth import get_current_user, User
from app.api import resumes, assessments, trust

app = FastAPI(
    title="TrustHire AI API",
    description="Production-grade AI recruitment platform backend",
    version="1.0.0"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Adjust in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include Routers
app.include_router(resumes.router, prefix="/api/v1")
app.include_router(assessments.router, prefix="/api/v1")
app.include_router(trust.router, prefix="/api/v1")

@app.get("/")
async def root():
    return {"message": "Welcome to TrustHire AI API", "status": "healthy"}

@app.get("/api/v1/me")
async def get_me(current_user: User = Depends(get_current_user)):
    return current_user

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
