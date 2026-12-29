from dotenv import load_dotenv
load_dotenv()

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import Base, engine
from app.routers import bug_session, evidence, hypothesis, chat
from app.routers import auth, bugs

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="BugRecall API",
    description="AI-powered debugging mentor for programming students.",
    version="2.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://localhost:5174",
        "http://127.0.0.1:5173",
        "http://127.0.0.1:5174",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Legacy routers (backward compat)
app.include_router(bug_session.router)
app.include_router(evidence.router)
app.include_router(hypothesis.router)
app.include_router(chat.router)

# New routers
app.include_router(auth.router)
app.include_router(bugs.router)


@app.get("/")
def root():
    return {"status": "BugRecall API is running", "version": "2.0.0"}