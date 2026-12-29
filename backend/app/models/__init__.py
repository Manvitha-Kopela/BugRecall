from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean, Float
from sqlalchemy.orm import relationship
from sqlalchemy.sql import func
from app.database import Base


class BugSession(Base):
    __tablename__ = "bug_sessions"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    project = Column(String, nullable=False)
    description = Column(Text, nullable=True)
    status = Column(String, default="OPEN")  # OPEN / CLOSED
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())

    evidence = relationship("Evidence", back_populates="session", cascade="all, delete-orphan")
    hypotheses = relationship("Hypothesis", back_populates="session", cascade="all, delete-orphan")


class Evidence(Base):
    __tablename__ = "evidence"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("bug_sessions.id"), nullable=False)
    type = Column(String, nullable=False)  # LOG / CODE / NOTE
    content = Column(Text, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    session = relationship("BugSession", back_populates="evidence")


class Hypothesis(Base):
    __tablename__ = "hypotheses"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("bug_sessions.id"), nullable=False)
    title = Column(String, nullable=False)
    status = Column(String, default="UNTESTED")  # UNTESTED / TESTED / CONFIRMED / RULED_OUT
    reason = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    session = relationship("BugSession", back_populates="hypotheses")


# ---- New models for student-facing bug tracking ----

class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True, nullable=False)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    bugs = relationship("Bug", back_populates="student", cascade="all, delete-orphan")
    sessions = relationship("DebuggingSession", back_populates="student", cascade="all, delete-orphan")


class Bug(Base):
    __tablename__ = "bugs"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    language = Column(String, nullable=False)
    code = Column(Text, nullable=False)
    error_message = Column(Text, nullable=False)
    error_type = Column(String, nullable=False)
    root_cause = Column(Text, nullable=True)
    explanation = Column(Text, nullable=True)
    solution = Column(Text, nullable=True)
    corrected_code = Column(Text, nullable=True)
    learning_tip = Column(Text, nullable=True)
    status = Column(String, default="unsolved")  # "unsolved" | "solved"
    expected_output = Column(Text, nullable=True)
    actual_output = Column(Text, nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())

    student = relationship("Student", back_populates="bugs")
    sessions = relationship("DebuggingSession", back_populates="bug", cascade="all, delete-orphan")
    relations_as_source = relationship(
        "BugRelation",
        foreign_keys="BugRelation.bug_id",
        back_populates="source_bug",
        cascade="all, delete-orphan",
    )
    relations_as_related = relationship(
        "BugRelation",
        foreign_keys="BugRelation.related_bug_id",
        back_populates="related_bug",
        cascade="all, delete-orphan",
    )


class DebuggingSession(Base):
    __tablename__ = "debugging_sessions"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    bug_id = Column(Integer, ForeignKey("bugs.id"), nullable=False)
    started_at = Column(DateTime(timezone=True), server_default=func.now())
    completed_at = Column(DateTime(timezone=True), nullable=True)
    was_recalled = Column(Boolean, default=False)

    student = relationship("Student", back_populates="sessions")
    bug = relationship("Bug", back_populates="sessions")


class BugRelation(Base):
    __tablename__ = "bug_relations"

    id = Column(Integer, primary_key=True, index=True)
    bug_id = Column(Integer, ForeignKey("bugs.id"), nullable=False)
    related_bug_id = Column(Integer, ForeignKey("bugs.id"), nullable=False)
    similarity_score = Column(Float, default=0.0)

    source_bug = relationship("Bug", foreign_keys=[bug_id], back_populates="relations_as_source")
    related_bug = relationship("Bug", foreign_keys=[related_bug_id], back_populates="relations_as_related")