"""AI provider abstraction for easy model swapping."""
import os
import json
import re
import httpx
from abc import ABC, abstractmethod
from dataclasses import dataclass
from typing import Optional


@dataclass
class BugAnalysis:
    error_type: str
    what_happened: str
    root_cause: str
    problematic_code: str
    why_this_happened: str
    suggested_fix: str
    corrected_code: str
    learning_tip: str


class AIProvider(ABC):
    @abstractmethod
    async def analyze_bug(
        self,
        language: str,
        code: str,
        error_message: str,
        expected_output: Optional[str],
        actual_output: Optional[str],
        recall_context: Optional[str],
    ) -> BugAnalysis:
        ...


class GeminiProvider(AIProvider):
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        self.url = (
            "https://generativelanguage.googleapis.com/v1beta/models/"
            "gemini-2.5-flash:generateContent"
        )

    async def analyze_bug(
        self,
        language: str,
        code: str,
        error_message: str,
        expected_output: Optional[str] = None,
        actual_output: Optional[str] = None,
        recall_context: Optional[str] = None,
    ) -> BugAnalysis:
        if not self.api_key:
            raise RuntimeError("GEMINI_API_KEY is not set")

        recall_section = ""
        if recall_context:
            recall_section = f"""
STUDENT'S PREVIOUS DEBUGGING HISTORY (RECALL):
{recall_context}

Use the above recall context to personalize your explanation. Reference the student's previous experience where relevant.
"""

        prompt = f"""You are BugRecall, an AI debugging mentor for programming students.
Your job is NOT to just fix the code. You must explain WHY the bug occurred, help the student understand it, and provide a structured educational breakdown.
{recall_section}
ANALYZE THIS BUG:
Language: {language}
Code:
```
{code}
```
Error Message: {error_message}
{f"Expected Output: {expected_output}" if expected_output else ""}
{f"Actual Output: {actual_output}" if actual_output else ""}

Respond ONLY with a JSON object (no markdown, no code fences) in this EXACT format:
{{
  "error_type": "short name like IndexError or NullPointerException",
  "what_happened": "one or two sentence plain English description of what went wrong",
  "root_cause": "technical root cause explanation",
  "problematic_code": "the exact problematic line or snippet from the code",
  "why_this_happened": "educational explanation of WHY this is a bug in {language}",
  "suggested_fix": "how to fix it (description + fixed snippet)",
  "corrected_code": "the complete corrected code",
  "learning_tip": "a memorable learning tip to avoid this bug in the future"
}}"""

        async with httpx.AsyncClient(timeout=60) as client:
            resp = await client.post(
                f"{self.url}?key={self.api_key}",
                headers={"content-type": "application/json"},
                json={
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"temperature": 0.2},
                },
            )
            resp.raise_for_status()
            data = resp.json()
            raw = data["candidates"][0]["content"]["parts"][0]["text"].strip()

        # Strip markdown code fences if present
        raw = re.sub(r"^```(?:json)?\s*", "", raw)
        raw = re.sub(r"\s*```$", "", raw)
        parsed = json.loads(raw)
        return BugAnalysis(**parsed)


def get_ai_provider() -> AIProvider:
    provider_name = os.getenv("AI_PROVIDER", "gemini").lower()
    if provider_name == "gemini":
        return GeminiProvider()
    raise ValueError(f"Unknown AI provider: {provider_name}")
