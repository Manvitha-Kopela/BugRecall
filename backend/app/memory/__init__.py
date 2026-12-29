"""
Memory layer stub — replaces the Cognee-based implementation.

The chat.py router imports `recall` from here; that interface is preserved.
Cognee is removed as a dependency; this stub returns an empty list so the
existing /sessions/{id}/ask and /sessions/{id}/summary endpoints continue
to work (they simply won't have persisted memory context).
"""
from typing import List


async def ingest_text(session_id: int, text: str) -> None:
    """No-op stub kept for any callers that still invoke ingest_text."""
    pass


async def recall(session_id: int, query: str, **kwargs) -> List[str]:
    """Stub that returns an empty list — backward-compatible with chat.py."""
    return []