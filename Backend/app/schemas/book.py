"""Define the validated public response shape for book records."""

from datetime import datetime

from pydantic import BaseModel, ConfigDict, Field


class BookResponse(BaseModel):
    id: str
    title: str
    author: str
    category: str | None = None
    publisher: str | None = None
    publication_year: int | None = Field(
        default=None,
        ge=0,
        le=3000,
    )
    language: str | None = None
    isbn_10: str | None = None
    isbn_13: str | None = None
    open_library_work_id: str | None = None
    open_library_edition_id: str | None = None
    metadata_last_synced_at: datetime | None = None
    cover_image_path: str | None = None
    cover_url: str | None = None
    source: str | None = None
    notes: str | None = None
    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)
