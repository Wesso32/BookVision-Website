"""Define the public API contract for book-cover recognition results."""

from pydantic import BaseModel, Field


class AlternativeMatchResponse(BaseModel):
    bookId: str | None = None
    title: str
    author: str | None = None
    confidence: str
    reason: str


class RecognitionResponse(BaseModel):
    bookId: str | None = None
    title: str
    author: str | None = None
    publisher: str | None = None
    category: str | None = None
    confidence: str
    extractedText: str
    matchSource: str
    fileName: str | None = None
    alternativeMatches: list[AlternativeMatchResponse] = Field(
        default_factory=list
    )
