"""
Recall Engine: finds similar bugs from a student's debugging history.

Similarity scoring (max 100):
- error_type exact match:        40 pts
- language exact match:          20 pts
- error_message keyword overlap: 30 pts (Jaccard)
- root_cause keyword overlap:    10 pts (Jaccard)

Threshold: score >= 40 to be considered "similar"
"""
import re
from typing import List, Tuple
from sqlalchemy.orm import Session
from app import models

STOP_WORDS = {
    "the", "a", "an", "is", "in", "at", "of", "to", "and", "or",
    "for", "on", "with", "error", "exception",
}


def _tokenize(text: str) -> set:
    if not text:
        return set()
    words = re.findall(r"[a-zA-Z0-9_]+", text.lower())
    return {w for w in words if w not in STOP_WORDS and len(w) > 1}


def _jaccard(a: set, b: set) -> float:
    if not a or not b:
        return 0.0
    intersection = len(a & b)
    union = len(a | b)
    return intersection / union if union > 0 else 0.0


def compute_similarity(
    bug: models.Bug,
    error_type: str,
    language: str,
    error_message: str,
) -> float:
    score = 0.0

    if bug.error_type.lower() == error_type.lower():
        score += 40

    if bug.language.lower() == language.lower():
        score += 20

    em_tokens = _tokenize(error_message)
    bug_em_tokens = _tokenize(bug.error_message)
    score += _jaccard(em_tokens, bug_em_tokens) * 30

    if bug.root_cause:
        rc_tokens = _tokenize(error_message + " " + error_type)
        bug_rc_tokens = _tokenize(bug.root_cause)
        score += _jaccard(rc_tokens, bug_rc_tokens) * 10

    return round(score, 2)


def find_similar_bugs(
    student_id: int,
    error_type: str,
    language: str,
    error_message: str,
    db: Session,
    threshold: float = 40.0,
    limit: int = 3,
) -> List[Tuple[models.Bug, float]]:
    """Return up to `limit` bugs from the student's history that score >= threshold."""
    history = db.query(models.Bug).filter(
        models.Bug.student_id == student_id,
    ).all()

    scored = []
    for bug in history:
        score = compute_similarity(bug, error_type, language, error_message)
        if score >= threshold:
            scored.append((bug, score))

    scored.sort(key=lambda x: x[1], reverse=True)
    return scored[:limit]
