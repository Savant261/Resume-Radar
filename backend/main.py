from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

# Import stubs for routers (will be implemented in later prompts)
# from routers import screen, auth

app = FastAPI(title="ResumeRadar API", version="1.0.0")

# Configure CORS for local development
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # Vite's default dev server
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Stubs for router includes
# app.include_router(screen.router, prefix="/api/v1/screen", tags=["screen"])
# app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])

@app.get("/health")
def health_check():
    """Health check endpoint to verify backend is up and running."""
    return {"status": "ok"}
