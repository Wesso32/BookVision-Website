"""Rank local and external book candidates using explainable text scores."""

import re
from dataclasses import dataclass
from difflib import SequenceMatcher


@dataclass(frozen=True)
class BookCandidate:
    source_id: str
    title: str
    author: str | None = None
    publisher: str | None = None
    category: str | None = None
    publication_year: int | None = None
    isbn_10: str | None = None
    isbn_13: str | None = None
    cover_url: str | None = None
    book_id: str | None = None
    source: str = "unknown"
    clip_similarity: float | None = None


@dataclass(frozen=True)
class RankedCandidate:
    candidate: BookCandidate
    score: float
    text_score: float
    metadata_score: float


ARABIC_DIACRITICS = re.compile(
    r"[\u0617-\u061A\u064B-\u0652\u0670\u06D6-\u06ED]"
)

ARABIC_TRANSLATION = str.maketrans(
    {
        "أ": "ا",
        "إ": "ا",
        "آ": "ا",
        "ٱ": "ا",
        "ى": "ي",
        "ـ": "",
    }
)


def normalize_arabic(value: str) -> str:
    value = value.translate(ARABIC_TRANSLATION)
    return ARABIC_DIACRITICS.sub("", value)


def normalize_text(value: str | None) -> str:
    normalized = normalize_arabic((value or "").casefold())
    normalized = re.sub(r"[^\w\s]", " ", normalized)
    return " ".join(normalized.split())


def _text_similarity(ocr_text: str, candidate: BookCandidate) -> float:
    normalized_ocr = normalize_text(ocr_text)
    candidate_text = normalize_text(
        f"{candidate.title} {candidate.author or ''}"
    )

    if not normalized_ocr or not candidate_text:
        return 0.0

    sequence_score = SequenceMatcher(
        None,
        normalized_ocr,
        candidate_text,
    ).ratio()

    ocr_tokens = set(normalized_ocr.split())
    candidate_tokens = set(candidate_text.split())
    coverage_score = (
        len(ocr_tokens & candidate_tokens) / len(candidate_tokens)
        if candidate_tokens
        else 0.0
    )

    return min(1.0, (sequence_score * 0.60) + (coverage_score * 0.40))


def _metadata_score(candidate: BookCandidate) -> float:
    fields = (
        candidate.title,
        candidate.author,
        candidate.publisher,
        candidate.isbn_10 or candidate.isbn_13,
        candidate.cover_url,
    )
    return sum(bool(value) for value in fields) / len(fields)


def rank_candidates(
    ocr_text: str,
    candidates: list[BookCandidate],
) -> list[RankedCandidate]:
    ranked: list[RankedCandidate] = []

    for candidate in candidates:
        text_score = _text_similarity(ocr_text, candidate)
        metadata_score = _metadata_score(candidate)

        if candidate.clip_similarity is None:
            final_score = (text_score * 0.85) + (metadata_score * 0.15)
        else:
            clip_score = max(0.0, min(1.0, candidate.clip_similarity))
            final_score = (
                (text_score * 0.60)
                + (clip_score * 0.30)
                + (metadata_score * 0.10)
            )

        ranked.append(
            RankedCandidate(
                candidate=candidate,
                score=max(0.0, min(1.0, final_score)),
                text_score=text_score,
                metadata_score=metadata_score,
            )
        )

    return sorted(
        ranked,
        key=lambda item: (
            -item.score,
            normalize_text(item.candidate.title),
            item.candidate.source_id,
        ),
    )
