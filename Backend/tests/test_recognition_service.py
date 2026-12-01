"""Verify metadata fallback behavior in the recognition service."""

import asyncio

from app.services import recognition
from app.services.metadata import MetadataServiceError
from app.services.ocr import OCRFragment, OCRResult


def test_provider_failure_stops_immediate_fallback_requests(monkeypatch):
    calls: list[tuple[str, int]] = []

    async def unavailable(query: str, limit: int = 5):
        calls.append((query, limit))
        raise MetadataServiceError("provider unavailable")

    monkeypatch.setattr(recognition, "search_books", unavailable)

    ocr_result = OCRResult(
        text="noisy complete OCR text",
        fragments=[
            OCRFragment(text="Strong fragment", confidence=0.95),
        ],
    )

    candidates = asyncio.run(
        recognition._search_external_candidates(ocr_result)
    )

    assert candidates == []
    assert calls == [("noisy complete OCR text", 5)]
