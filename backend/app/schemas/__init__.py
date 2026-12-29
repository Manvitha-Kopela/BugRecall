from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional, List


# ---- BugSession (legacy) ----

class BugSessionCreate(BaseModel):
    title: str
    project: str
    description: Optional[str] = None


class BugSessionOut(BaseModel):
    id: int
    title: str
    project: str
    description: Optional[str]
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


# ---- Evidence (legacy) ----

class EvidenceCreate(BaseModel):
    session_id: int
    type: str
    content: str


class EvidenceOut(BaseModel):
    id: int
    session_id: int
    type: str
    content: str
    created_at: datetime

    class Config:
        from_attributes = True


# ---- Hypothesis (legacy) ----

class HypothesisCreate(BaseModel):
    session_id: int
    title: str


class HypothesisUpdate(BaseModel):
    status: str
    reason: Optional[str] = None


class HypothesisOut(BaseModel):
    id: int
    session_id: int
    title: str
    status: str
    reason: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


# ---- Chat / Recall (legacy) ----

class ChatRequest(BaseModel):
    question: str


class ChatResponse(BaseModel):
    answer: str


# ---- Auth ----

class SignupRequest(BaseModel):
    name: str
    email: str
    password: str


class LoginRequest(BaseModel):
    email: str
    password: str


class StudentOut(BaseModel):
    id: int
    name: str
    email: str
    created_at: datetime

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    student: StudentOut


# ---- Bug Analysis ----

class BugAnalysisOut(BaseModel):
    error_type: str
    what_happened: str
    root_cause: str
    problematic_code: str
    why_this_happened: str
    suggested_fix: str
    corrected_code: str
    learning_tip: str


class BugCreate(BaseModel):
    language: str
    code: str
    error_message: str
    expected_output: Optional[str] = None
    actual_output: Optional[str] = None


# Alias — request body for POST /bugs/analyze is identical to BugCreate
BugAnalysisRequest = BugCreate


class BugOut(BaseModel):
    id: int
    student_id: int
    language: str
    code: str
    error_message: str
    error_type: str
    root_cause: Optional[str]
    explanation: Optional[str]
    solution: Optional[str]
    corrected_code: Optional[str]
    learning_tip: Optional[str]
    status: str
    expected_output: Optional[str]
    actual_output: Optional[str]
    created_at: datetime

    class Config:
        from_attributes = True


class BugAnalysisResponse(BaseModel):
    bug: BugOut
    analysis: BugAnalysisOut
    recalled_bugs: List[BugOut]
    was_recalled: bool


# ---- Dashboard ----

class DashboardStats(BaseModel):
    total_bugs: int
    total_sessions: int
    recalled_bugs: int
    most_common_error: Optional[str]
    recent_bugs: List[BugOut]


# ---- Solve ----

class SolveBugRequest(BaseModel):
    status: str = "solved"