"""Orchestrate image decoding, OCR, metadata search, and candidate ranking."""

from dataclasses import dataclass
from typing import Iterable

from app.services.image_processing import decode_image
from app.services.metadata import MetadataServiceError, search_books
from app.services.ocr import extract_text
from app.services.ranking import (
    BookCandidate,
    RankedCandidate,
    normalize_text,
    rank_candidates,
)


MINIMUM_MATCH_SCORE = 0.35
MAX_ALTERNATIVES = 3


class RecognitionError(RuntimeError):
    """Base class for controlled recognition failures."""


class InvalidImageError(RecognitionError):
    """Raised when uploaded bytes cannot be decoded as an image."""


class NoMatchError(RecognitionError):
    """Raised when the image does not produce a confident book match."""


class RecognitionUnavailableError(RecognitionError):
    """Raised when an AI dependency cannot process the request."""


@dataclass(frozen=True)
class AlternativeRecognitionResult:
    book_id: str | None
    title: str
    author: str | None
    score: float
    reason: str


@dataclass(frozen=True)
class RecognitionResult:
    book_id: str | None
    title: str
    author: str | None
    publisher: str | None
    category: str | None
    score: float
    extracted_text: str
    match_source: str
    alternatives: list[AlternativeRecognitionResult]


def _local_candidates(local_books: Iterable[object]) -> list[BookCandidate]:
    return [
        BookCandidate(
            source_id=str(book.id),
            book_id=str(book.id),
            title=str(book.title),
            author=book.author,
            publisher=book.publisher,
            category=book.category,
            publication_year=book.publication_year,
            isbn_10=book.isbn_10,
            isbn_13=book.isbn_13,
            cover_url=book.cover_url,
            source="BookVision database",
        )
        for book in local_books
    ]


def _deduplicate_candidates(
    local_candidates: list[BookCandidate],
    external_candidates: list[BookCandidate],
) -> list[BookCandidate]:
    combined = list(local_candidates)
    seen = {
        (normalize_text(candidate.title), normalize_text(candidate.author))
        for candidate in local_candidates
    }

    for candidate in external_candidates:
        key = (normalize_text(candidate.title), normalize_text(candidate.author))
        if key not in seen:
            combined.append(candidate)
            seen.add(key)

    return combined


def _alternative_result(item: RankedCandidate) -> AlternativeRecognitionResult:
    return AlternativeRecognitionResult(
        book_id=item.candidate.book_id,
        title=item.candidate.title,
        author=item.candidate.author,
        score=item.score,
        reason=f"OCR text similarity from {item.candidate.source}",
    )


async def recognize_cover(
    content: bytes,
    *,
    local_books: Iterable[object] = (),
) -> RecognitionResult:
    try:
        image = decode_image(content)
    except ValueError as exc:
        raise InvalidImageError(str(exc)) from exc

    try:
        ocr_result = extract_text(image)
    except Exception as exc:
        raise RecognitionUnavailableError("OCR processing is unavailable") from exc

    if not ocr_result.text.strip():
        raise NoMatchError("No readable book text was found")

    local = _local_candidates(local_books)

    try:
        external = await search_books(ocr_result.text)
    except MetadataServiceError:
        # Local seeded books remain a useful offline fallback.
        external = []

    ranked = rank_candidates(
        ocr_result.text,
        _deduplicate_candidates(local, external),
    )

    if not ranked or ranked[0].score < MINIMUM_MATCH_SCORE:
        raise NoMatchError("No confident book match was found")

    best = ranked[0]
    alternatives = [
        _alternative_result(item)
        for item in ranked[1 : MAX_ALTERNATIVES + 1]
    ]
    sources = {best.candidate.source}
    if external:
        sources.add("Open Library")

    return RecognitionResult(
        book_id=best.candidate.book_id,
        title=best.candidate.title,
        author=best.candidate.author,
        publisher=best.candidate.publisher,
        category=best.candidate.category,
        score=best.score,
        extracted_text=ocr_result.text,
        match_source="OCR + " + " + ".join(sorted(sources)),
        alternatives=alternatives,
    )
