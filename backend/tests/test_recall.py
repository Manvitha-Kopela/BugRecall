import pytest
from app.recall import compute_similarity, _tokenize, _jaccard
from app.models import Bug

def test_tokenize():
    tokens = _tokenize("An error occurred: list index out of range")
    assert "error" not in tokens  # "error" is in STOP_WORDS
    assert "an" not in tokens     # "an" is in STOP_WORDS
    assert "list" in tokens
    assert "index" in tokens
    assert "range" in tokens
    assert "out" in tokens

def test_jaccard():
    a = {"list", "index", "range"}
    b = {"list", "index", "bounds"}
    # intersection = 2, union = 4 -> 0.5
    assert pytest.approx(_jaccard(a, b), 0.01) == 0.5

def test_compute_similarity_exact_and_language():
    mock_bug = Bug(
        id=1,
        student_id=1,
        language="python",
        error_type="IndexError",
        error_message="IndexError: list index out of range",
        root_cause="List index 3 is invalid for length 3",
    )
    
    # Same error type + same language + overlapping message
    score = compute_similarity(
        bug=mock_bug,
        error_type="IndexError",
        language="python",
        error_message="IndexError: list index out of range"
    )
    # 40 (type) + 20 (lang) + 30 (msg match) + 10 (root cause overlap) = 100
    assert score >= 90.0

def test_compute_similarity_different_type_and_lang():
    mock_bug = Bug(
        id=2,
        student_id=1,
        language="python",
        error_type="IndexError",
        error_message="IndexError: list index out of range",
        root_cause="List index out of range",
    )
    
    score = compute_similarity(
        bug=mock_bug,
        error_type="NullPointerException",
        language="java",
        error_message="NullPointerException at Main.java:12"
    )
    assert score == 0.0
