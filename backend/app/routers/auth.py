"""Authentication routes: signup, login, me."""
from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas
from app.auth import (
    hash_password,
    verify_password,
    create_access_token,
    get_current_student,
    ACCESS_TOKEN_EXPIRE_MINUTES,
)

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post(
    "/signup",
    response_model=schemas.TokenResponse,
    status_code=status.HTTP_201_CREATED,
)
def signup(req: schemas.SignupRequest, db: Session = Depends(get_db)):
    """Register a new student account and return a JWT token."""
    existing = db.query(models.Student).filter(models.Student.email == req.email).first()
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    student = models.Student(
        name=req.name,
        email=req.email,
        password_hash=hash_password(req.password),
    )
    db.add(student)
    db.commit()
    db.refresh(student)

    token = create_access_token(
        {"sub": str(student.id)},
        timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return schemas.TokenResponse(
        access_token=token,
        student=schemas.StudentOut.model_validate(student),
    )


@router.post("/login", response_model=schemas.TokenResponse)
def login(req: schemas.LoginRequest, db: Session = Depends(get_db)):
    """Authenticate a student and return a JWT token."""
    student = db.query(models.Student).filter(models.Student.email == req.email).first()
    if not student or not verify_password(req.password, student.password_hash):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = create_access_token(
        {"sub": str(student.id)},
        timedelta(minutes=ACCESS_TOKEN_EXPIRE_MINUTES),
    )
    return schemas.TokenResponse(
        access_token=token,
        student=schemas.StudentOut.model_validate(student),
    )


@router.get("/me", response_model=schemas.StudentOut)
def me(current_student: models.Student = Depends(get_current_student)):
    """Return the currently authenticated student's profile."""
    return current_student
