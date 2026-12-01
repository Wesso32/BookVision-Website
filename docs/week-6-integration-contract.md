# Week 6 Frontend/Backend Integration Contract

This document freezes the BookVision client contract used during Week 6. It is
based on the FastAPI response schemas and routes implemented on 15 Jul 2026.

## Local Origins

- Frontend: `http://localhost:5173` or `http://127.0.0.1:5173`
- Backend: `http://127.0.0.1:8000`
- FastAPI CORS permits both documented Vite origins.

## Recognize a Book Cover

`POST /api/recognition/book-cover`

The request is `multipart/form-data` with one `file` field. The client must let
the browser create the multipart boundary.

Successful response:

```json
{
  "bookId": null,
  "title": "Re-envisioning sovereignty",
  "author": "Trudy Jacobsen",
  "publisher": "Ashgate",
  "category": "Human rights",
  "confidence": "66%",
  "extractedText": "5) re envisioning sovereigniy",
  "matchSource": "OCR + Open Library",
  "fileName": "5500454-L.jpg",
  "alternativeMatches": [
    {
      "bookId": null,
      "title": "Re-envisioning socialism",
      "author": "Prabhat Patnaik",
      "confidence": "54%",
      "reason": "OCR text similarity from Open Library"
    },
    {
      "bookId": null,
      "title": "Re-Envisioning Global Development",
      "author": "Sandra Halperin",
      "confidence": "52%",
      "reason": "OCR text similarity from Open Library"
    },
    {
      "bookId": null,
      "title": "Re-Envisioning Chinese Education",
      "author": "Guoping Zhao",
      "confidence": "50%",
      "reason": "OCR text similarity from Open Library"
    }
  ]
}
```

Nullability and ID rules:

- `bookId` is a local BookVision `books.id` or `null`. Open Library IDs must
  never be placed in this field.
- `author`, `publisher`, `category`, and `fileName` may be `null`.
- `alternativeMatches` is always a list and may be empty.
- An alternative `bookId` and `author` may be `null`.
- `confidence` is a prototype match score, not a statistical probability.
- An external-only result keeps `bookId: null` and must not create a details
  URL.

## Get Local Book Details

`GET /api/books/{book_id}`

Successful response fields:

- Required: `id`, `title`, `author`, `created_at`, `updated_at`.
- Optional: `category`, `publisher`, `publication_year`, `language`,
  `isbn_10`, `isbn_13`, `open_library_work_id`,
  `open_library_edition_id`, `metadata_last_synced_at`,
  `cover_image_path`, `cover_url`, `source`, and `notes`.

```json
{
  "id": "sample-013",
  "title": "ليالي ألف ليلة",
  "author": "نجيب محفوظ",
  "category": "رواية",
  "publisher": null,
  "publication_year": null,
  "language": "Arabic",
  "isbn_10": null,
  "isbn_13": null,
  "open_library_work_id": null,
  "open_library_edition_id": null,
  "metadata_last_synced_at": null,
  "cover_image_path": "tests/fixtures/covers/ليالي-الف-ليلة.jpg",
  "cover_url": "",
  "source": "manual sample",
  "notes": "Arabic cover used for Week 5 recognition testing.",
  "created_at": "2026-07-13T14:20:44.030069+03:00",
  "updated_at": "2026-07-13T14:20:44.030069+03:00"
}
```

The frontend maps backend snake_case names to its display names. An unknown
local ID returns `404` with `{"detail": "Book not found"}`. Missing or empty
IDs are rejected by the frontend without making a request.

## Error Contract

| Situation | Status | Expected `detail` or frontend behavior |
|---|---:|---|
| Missing upload field | 422 | FastAPI validation detail |
| Unsupported MIME type | 415 | `Unsupported file type` |
| File larger than 5 MB | 413 | `File is too large` |
| Invalid image bytes | 400 | Controlled invalid-image message |
| No readable OCR text | 404 | `No readable book text was found` |
| No candidate above the threshold | 404 | `No confident book match was found` |
| OCR/model unavailable | 503 | `Recognition service is temporarily unavailable` |
| Recognition history write fails | 500 | `Recognition succeeded but history could not be saved` |
| Unknown local book ID | 404 | `Book not found` |
| Open Library unavailable | fallback | Continue with local candidates; otherwise return the controlled no-match response |
| Backend unreachable or non-JSON failure | client error | Show a safe connection/server message and allow retry |

## Recognition History Policy

- Each successful recognition request creates exactly one
  `search_history` row.
- A successful local match stores the local BookVision `books.id` in
  `search_history.book_id`.
- A successful external-only result creates history with
  `search_history.book_id` set to `null`.
- Validation failures, invalid images, controlled no-match results, and
  unavailable recognition services do not create history rows.
- If recognition succeeds but history persistence fails, the API returns
  `500` with `Recognition succeeded but history could not be saved`.

## Identifier Storage Policy

- `books.id` contains only BookVision local identifiers.
- `search_history.book_id` contains a local BookVision ID or `null`.
- Open Library work and edition IDs are stored only in
  `open_library_work_id` and `open_library_edition_id`.
- External provider identifiers must never be copied into `books.id` or
  `search_history.book_id`.
- An external-only recognition response uses `bookId: null`.

## Frontend Display Decisions

- Use `Not available` for missing author, publisher, category, language, year,
  description, and ISBN values.
- Use the local BookVision placeholder when `cover_url` is missing.
- Hide the alternative section when `alternativeMatches` is empty.
- Use a stable composite key when an alternative has no local `bookId`.
- Show **View Book Details** only for a non-empty local `bookId`.
- Keep external-only metadata visible and explain that local details are not
  available because the book has not been saved in BookVision.
- Show the backend `detail` for controlled validation and no-match responses.
- Distinguish controlled API errors from connection and unexpected server
  errors.

## Acceptance Cases

1. Clear local match: upload `الابعاد-المجهولة.jpg`; expect a successful
   response with local `bookId: "sample-011"`, then open that exact database
   record on the details page. **Passed.**
2. Controlled no-match: upload `not-book.jpg`; expect `404` and no broken
   details link. **Passed.**
3. External-only match: upload the tested cover for *The Global Politics of
   the Environment* by Lorraine Elliott; expect success with `bookId: null`,
   visible metadata, and no details link. **Passed.**
4. Slow CPU recognition: show an additional "still analyzing" explanation
   after 8 seconds. Do not cancel a valid request automatically. The recorded
   request took **3.71 seconds**, so the slow-message threshold was not reached.

## Manual Upload Verification — 23 Jul 2026

| Case | Actual result | Status |
|---|---|---|
| Local seeded cover | Correct local metadata and `sample-011` details link appeared | Passed |
| External-only cover | Metadata remained visible and no local details link appeared | Passed |
| Non-book image | Controlled no-match message appeared and retry remained available | Passed |
| Missing metadata | `Not available` fallbacks appeared | Passed |
| Empty alternatives | Empty alternatives section stayed hidden | Passed |
| Slow-processing state | Eight-second explanatory state verified | Passed |
| Browser console | Invalid `font` attribute was removed after review; final refresh check remains | Pending retest |
