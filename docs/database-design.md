# BookVision Database Design

This document describes the Week 4 PostgreSQL schema and records the database entities intentionally deferred to later phases.

## Week 4 Scope

Week 4 implements two entities:

- `books`: canonical metadata for books returned by the API.
- `search_history`: recognition activity that can later support user history and trending calculations.

Authentication is not implemented, so history records are anonymous. Users, preferences, stores, book images, and dedicated recognition-request records remain planned work.

## Relationship Map

```text
books (1) -------- (many) search_history
```

A search-history record may reference one matched book. Its `book_id` is nullable so unmatched activity can be represented later. Deleting a book sets related history `book_id` values to `NULL` rather than deleting the history.

## `books`

| Field | Type | Rules | Purpose |
|---|---|---|---|
| `id` | string(50) | primary key | Stable application identifier such as `sample-001`. |
| `title` | string(255) | required, indexed | Book title and searchable text. |
| `author` | string(255) | required, indexed | Author display name and searchable text. |
| `category` | string(100) | optional, indexed | Search and dashboard grouping. |
| `publisher` | string(255) | optional | Publisher metadata. |
| `publication_year` | integer | optional | Original publication year. |
| `language` | string(50) | optional | Book language. |
| `isbn_10` | string(10) | optional, unique index | Normalized ISBN-10 without separators. |
| `isbn_13` | string(13) | optional, unique index | Normalized ISBN-13 without separators. |
| `cover_image_path` | string(500) | optional | Local or managed-storage path; image bytes are not stored in PostgreSQL. |
| `cover_url` | string(500) | optional | External cover URL. |
| `source` | string(100) | optional | Origin of the metadata. |
| `notes` | text | optional | Internal seed or metadata notes. |
| `created_at` | timestamp with timezone | database default | Record creation time. |
| `updated_at` | timestamp with timezone | database default/update | Last model update time. |

## `search_history`

| Field | Type | Rules | Purpose |
|---|---|---|---|
| `id` | integer | primary key | Database-generated history identifier. |
| `book_id` | string(50) | optional foreign key, indexed | Matched `books.id`; set to `NULL` if the book is deleted. |
| `query` | string(500) | optional | Reserved for a typed search query. |
| `extracted_text` | text | optional | OCR or simulated text used during recognition. |
| `confidence` | numeric(5,4) | optional | Numeric score such as `0.9600`, not a formatted percentage string. |
| `created_at` | timestamp with timezone | database default, indexed | Recognition/search time for chronological and trending queries. |

## Current Write Behavior

A successful simulated recognition writes one anonymous `search_history` row with the matched book, extracted text, confidence, and timestamp. If the configured simulated book is missing, the endpoint returns `404` and does not create history. A failed database write is rolled back and returned as a safe `500` response.

There is no public history-reading endpoint yet. This avoids exposing anonymous activity before authentication and ownership rules are designed.

## Deferred Entities

- `users`: authentication identity and account state.
- `user_preferences`: language, theme, and later recommendation settings.
- `book_images`: managed cover-image locations and image metadata.
- `recognition_requests`: detailed AI/OCR processing lifecycle if it becomes separate from search history.
- `stores`: store metadata.
- `book_stores`: many-to-many book/store links, prices, and URLs.

These entities require a later design pass for fields, ownership, deletion rules, and API authorization before migrations are created.
