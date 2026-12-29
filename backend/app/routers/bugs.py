"""
Bug routes — all endpoints require a valid JWT Bearer token.

Students can only see/modify their own bugs.
"""
import re
from collections import Counter
from datetime import datetime, timezone
from typing import List, Optional

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.orm import Session

from app.database import get_db
from app import models, schemas
from app.auth import get_current_student
from app.ai import get_ai_provider, BugAnalysis
from app.recall import find_similar_bugs

router = APIRouter(prefix="/bugs", tags=["Bugs"])

# ---------------------------------------------------------------------------
# Helpers
# ---------------------------------------------------------------------------

_KNOWN_ERROR_TYPES = [
    "IndexError",
    "NameError",
    "TypeError",
    "ValueError",
    "AttributeError",
    "KeyError",
    "ZeroDivisionError",
    "NullPointerException",
    "ArrayIndexOutOfBoundsException",
    "segmentation fault",
    "segfault",
    "undefined",
    "Cannot read",
    "is not a function",
    "SyntaxError",
    "RuntimeError",
    "ImportError",
    "ModuleNotFoundError",
    "RecursionError",
    "MemoryError",
    "OverflowError",
    "StopIteration",
    "FileNotFoundError",
    "PermissionError",
    "TimeoutError",
    "ConnectionError",
    "OSError",
    "IOError",
    "UnicodeDecodeError",
    "UnicodeEncodeError",
]


def _guess_error_type(error_message: str) -> str:
    """
    Preliminary error-type extraction before AI analysis.
    Scans error_message for known error keywords; falls back to
    splitting on ':' and taking the first word.
    """
    for known in _KNOWN_ERROR_TYPES:
        if known.lower() in error_message.lower():
            return known

    # Fallback: first colon-delimited token, stripped
    first_token = error_message.split(":")[0].strip()
    # Keep only if it looks like an identifier (no spaces, reasonable length)
    if first_token and " " not in first_token and len(first_token) <= 60:
        return first_token

    return "UnknownError"


def _build_recall_context(similar: List[tuple]) -> Optional[str]:
    """Format a list of (Bug, score) tuples into a readable recall context string."""
    if not similar:
        return None
    lines = []
    for i, (bug, score) in enumerate(similar, 1):
        lines.append(
            f"[Past Bug #{i} — similarity {score:.0f}/100]\n"
            f"  Language:    {bug.language}\n"
            f"  Error type:  {bug.error_type}\n"
            f"  Error:       {bug.error_message}\n"
            f"  Root cause:  {bug.root_cause or '(not recorded)'}\n"
            f"  Learning tip:{bug.learning_tip or '(none)'}\n"
        )
    return "\n".join(lines)


# ---------------------------------------------------------------------------
# POST /bugs/analyze
# ---------------------------------------------------------------------------

@router.post(
    "/analyze",
    response_model=schemas.BugAnalysisResponse,
    status_code=status.HTTP_201_CREATED,
    summary="Submit a bug for AI analysis",
)
async def analyze_bug(
    req: schemas.BugCreate,
    db: Session = Depends(get_db),
    current_student: models.Student = Depends(get_current_student),
):
    """
    1. Guess preliminary error type from error_message keywords.
    2. Run the Recall Engine to find similar past bugs.
    3. Build a recall context string from similar bugs.
    4. Call the AI provider to produce a structured BugAnalysis.
    5. Persist the Bug, DebuggingSession, and BugRelations.
    6. Return BugAnalysisResponse.
    """
    # Step 1 — preliminary error type
    preliminary_error_type = _guess_error_type(req.error_message)

    # Step 2 — recall similar bugs (before AI, using preliminary type)
    similar = find_similar_bugs(
        student_id=current_student.id,
        error_type=preliminary_error_type,
        language=req.language,
        error_message=req.error_message,
        db=db,
    )

    # Step 3 — build recall context
    recall_context = _build_recall_context(similar)

    # Step 4 — AI analysis
    provider = get_ai_provider()
    try:
        analysis: BugAnalysis = await provider.analyze_bug(
            language=req.language,
            code=req.code,
            error_message=req.error_message,
            expected_output=req.expected_output,
            actual_output=req.actual_output,
            recall_context=recall_context,
        )
    except Exception as exc:
        raise HTTPException(
            status_code=status.HTTP_502_BAD_GATEWAY,
            detail=f"AI provider error: {exc}",
        )

    # Step 5 — persist Bug
    bug = models.Bug(
        student_id=current_student.id,
        language=req.language,
        code=req.code,
        error_message=req.error_message,
        error_type=analysis.error_type,
        root_cause=analysis.root_cause,
        explanation=analysis.what_happened,
        solution=analysis.suggested_fix,
        corrected_code=analysis.corrected_code,
        learning_tip=analysis.learning_tip,
        status="unsolved",
        expected_output=req.expected_output,
        actual_output=req.actual_output,
    )
    db.add(bug)
    db.flush()  # get bug.id without committing

    # Step 6 — persist DebuggingSession
    session = models.DebuggingSession(
        student_id=current_student.id,
        bug_id=bug.id,
        was_recalled=len(similar) > 0,
        completed_at=datetime.now(timezone.utc),
    )
    db.add(session)
    db.flush()

    # Step 7 — persist BugRelations for similar bugs
    for similar_bug, score in similar:
        relation = models.BugRelation(
            bug_id=bug.id,
            related_bug_id=similar_bug.id,
            similarity_score=score,
        )
        db.add(relation)

    db.commit()
    db.refresh(bug)

    # Build response
    analysis_out = schemas.BugAnalysisOut(
        error_type=analysis.error_type,
        what_happened=analysis.what_happened,
        root_cause=analysis.root_cause,
        problematic_code=analysis.problematic_code,
        why_this_happened=analysis.why_this_happened,
        suggested_fix=analysis.suggested_fix,
        corrected_code=analysis.corrected_code,
        learning_tip=analysis.learning_tip,
    )

    recalled_bug_outs = [schemas.BugOut.model_validate(b) for b, _ in similar]

    return schemas.BugAnalysisResponse(
        bug=schemas.BugOut.model_validate(bug),
        analysis=analysis_out,
        recalled_bugs=recalled_bug_outs,
        was_recalled=len(similar) > 0,
    )


# ---------------------------------------------------------------------------
# GET /bugs/stats  (must come before /bugs/{bug_id} to avoid routing conflict)
# ---------------------------------------------------------------------------

@router.get(
    "/stats",
    response_model=schemas.DashboardStats,
    summary="Get dashboard statistics for the current student",
)
def get_stats(
    db: Session = Depends(get_db),
    current_student: models.Student = Depends(get_current_student),
):
    """Return aggregate stats for the student's dashboard."""
    bugs = (
        db.query(models.Bug)
        .filter(models.Bug.student_id == current_student.id)
        .all()
    )

    sessions = (
        db.query(models.DebuggingSession)
        .filter(models.DebuggingSession.student_id == current_student.id)
        .all()
    )

    total_bugs = len(bugs)
    total_sessions = len(sessions)
    recalled_bugs = sum(1 for s in sessions if s.was_recalled)

    # Most common error type
    error_counts = Counter(b.error_type for b in bugs if b.error_type)
    most_common_error = error_counts.most_common(1)[0][0] if error_counts else None

    # Last 5 bugs (newest first)
    recent_bugs = sorted(bugs, key=lambda b: b.created_at, reverse=True)[:5]

    return schemas.DashboardStats(
        total_bugs=total_bugs,
        total_sessions=total_sessions,
        recalled_bugs=recalled_bugs,
        most_common_error=most_common_error,
        recent_bugs=[schemas.BugOut.model_validate(b) for b in recent_bugs],
    )


# ---------------------------------------------------------------------------
# GET /bugs/
# ---------------------------------------------------------------------------

@router.get(
    "/",
    response_model=List[schemas.BugOut],
    summary="List the current student's bugs",
)
def list_bugs(
    language: Optional[str] = Query(None, description="Filter by language"),
    error_type: Optional[str] = Query(None, description="Filter by error type"),
    sort: str = Query("newest", description="Sort order: newest | oldest | status"),
    db: Session = Depends(get_db),
    current_student: models.Student = Depends(get_current_student),
):
    """Return all bugs belonging to the current student with optional filters."""
    query = db.query(models.Bug).filter(models.Bug.student_id == current_student.id)

    if language:
        query = query.filter(models.Bug.language.ilike(f"%{language}%"))
    if error_type:
        query = query.filter(models.Bug.error_type.ilike(f"%{error_type}%"))

    bugs = query.all()

    if sort == "oldest":
        bugs.sort(key=lambda b: b.created_at)
    elif sort == "status":
        bugs.sort(key=lambda b: b.status)
    else:  # default: newest
        bugs.sort(key=lambda b: b.created_at, reverse=True)

    return [schemas.BugOut.model_validate(b) for b in bugs]


# ---------------------------------------------------------------------------
# GET /bugs/{bug_id}
# ---------------------------------------------------------------------------

@router.get(
    "/{bug_id}",
    response_model=schemas.BugOut,
    summary="Get a specific bug",
)
def get_bug(
    bug_id: int,
    db: Session = Depends(get_db),
    current_student: models.Student = Depends(get_current_student),
):
    """Return a single bug. Students can only access their own bugs."""
    bug = (
        db.query(models.Bug)
        .filter(
            models.Bug.id == bug_id,
            models.Bug.student_id == current_student.id,
        )
        .first()
    )
    if not bug:
        raise HTTPException(status_code=404, detail="Bug not found")
    return schemas.BugOut.model_validate(bug)


# ---------------------------------------------------------------------------
# PATCH /bugs/{bug_id}/solve
# ---------------------------------------------------------------------------

@router.patch(
    "/{bug_id}/solve",
    response_model=schemas.BugOut,
    summary="Mark a bug as solved",
)
def solve_bug(
    bug_id: int,
    req: schemas.SolveBugRequest,
    db: Session = Depends(get_db),
    current_student: models.Student = Depends(get_current_student),
):
    """Update a bug's status (e.g., mark as 'solved')."""
    bug = (
        db.query(models.Bug)
        .filter(
            models.Bug.id == bug_id,
            models.Bug.student_id == current_student.id,
        )
        .first()
    )
    if not bug:
        raise HTTPException(status_code=404, detail="Bug not found")

    allowed_statuses = {"solved", "unsolved"}
    if req.status not in allowed_statuses:
        raise HTTPException(
            status_code=400,
            detail=f"Invalid status. Must be one of: {allowed_statuses}",
        )

    bug.status = req.status
    db.commit()
    db.refresh(bug)
    return schemas.BugOut.model_validate(bug)


# ---------------------------------------------------------------------------
# GET /bugs/{bug_id}/related
# ---------------------------------------------------------------------------

@router.get(
    "/{bug_id}/related",
    response_model=List[schemas.BugOut],
    summary="Get bugs related to a specific bug",
)
def get_related_bugs(
    bug_id: int,
    db: Session = Depends(get_db),
    current_student: models.Student = Depends(get_current_student),
):
    """Return bugs that were recorded as similar to this bug during analysis."""
    # Verify ownership
    bug = (
        db.query(models.Bug)
        .filter(
            models.Bug.id == bug_id,
            models.Bug.student_id == current_student.id,
        )
        .first()
    )
    if not bug:
        raise HTTPException(status_code=404, detail="Bug not found")

    relations = (
        db.query(models.BugRelation)
        .filter(models.BugRelation.bug_id == bug_id)
        .order_by(models.BugRelation.similarity_score.desc())
        .all()
    )

    related_bugs = []
    for rel in relations:
        related = (
            db.query(models.Bug)
            .filter(
                models.Bug.id == rel.related_bug_id,
                models.Bug.student_id == current_student.id,
            )
            .first()
        )
        if related:
            related_bugs.append(schemas.BugOut.model_validate(related))

    return related_bugs
