# Week 3 API Documentation

Week 3 adds the first FastAPI backend skeleton for BookVision. The API currently uses local sample data and simulated recognition results.

Base local URL:

```text
http://127.0.0.1:8000
```

## Run Commands

From the `Backend` folder:

```powershell
.\.venv\Scripts\Activate.ps1
uvicorn app.main:app --reload
```

Run backend tests:

```powershell
python -m pytest
```

Interactive API docs:

```text
http://127.0.0.1:8000/docs
http://127.0.0.1:8000/redoc
```

## GET /

Purpose: confirm the backend root route is reachable.

Sample request:

```text
GET /
```

Sample response:

```json
{
  "message": "BookVision backend is running"
}
```

Possible errors:

- `500`: unexpected backend error.

## GET /health

Purpose: simple health check for local backend verification.

Sample request:

```text
GET /health
```

Sample response:

```json
{
  "status": "ok"
}
```

Possible errors:

- `500`: unexpected backend error.

## GET /api/books

Purpose: return all sample books from `Backend/app/data/sample-books.json`.

Sample request:

```text
GET /api/books
```

Sample response:

```json
[
  {
    "id": "sample-001",
    "title": "Atomic Habits",
    "author": "James Clear",
    "category": "Self Development",
    "publisher": "Avery",
    "publication_year": 2018,
    "language": "English",
    "isbn_10": null,
    "isbn_13": null,
    "cover_image_path": "",
    "cover_url": "",
    "source": "manual sample",
    "notes": "Starter sample record for frontend, backend, and AI recognition testing."
  }
]
```

Possible errors:

- `500`: sample data file cannot be read or parsed.

## GET /api/books/search

Purpose: search sample books by title, author, or category.

Query parameters:

- `q`: search text.

Sample request:

```text
GET /api/books/search?q=atomic
```

Sample response:

```json
[
  {
    "id": "sample-001",
    "title": "Atomic Habits",
    "author": "James Clear",
    "category": "Self Development",
    "publisher": "Avery",
    "publication_year": 2018,
    "language": "English",
    "isbn_10": null,
    "isbn_13": null,
    "cover_image_path": "",
    "cover_url": "",
    "source": "manual sample",
    "notes": "Starter sample record for frontend, backend, and AI recognition testing."
  }
]
```

No-match response:

```json
[]
```

Possible errors:

- `422`: missing required `q` query parameter.
- `500`: sample data file cannot be read or parsed.

## GET /api/books/{book_id}

Purpose: return one sample book by ID.

Sample request:

```text
GET /api/books/sample-001
```

Sample response:

```json
{
  "id": "sample-001",
  "title": "Atomic Habits",
  "author": "James Clear",
  "category": "Self Development",
  "publisher": "Avery",
  "publication_year": 2018,
  "language": "English",
  "isbn_10": null,
  "isbn_13": null,
  "cover_image_path": "",
  "cover_url": "",
  "source": "manual sample",
  "notes": "Starter sample record for frontend, backend, and AI recognition testing."
}
```

Not-found response:

```json
{
  "detail": "Book not found"
}
```

Possible errors:

- `404`: book ID does not exist.
- `500`: sample data file cannot be read or parsed.

## POST /api/uploads/book-cover

Purpose: validate a book cover image upload and return basic file details. The file is not permanently stored yet.

Allowed content types:

- `image/png`
- `image/jpeg`
- `image/jpg`
- `image/webp`

Maximum size:

```text
5 MB
```

Sample request:

```text
POST /api/uploads/book-cover
Content-Type: multipart/form-data
file: cover.png
```

Sample response:

```json
{
  "fileName": "cover.png",
  "contentType": "image/png",
  "size": 18,
  "accepted": true
}
```

Unsupported type response:

```json
{
  "detail": "Unsupported file type"
}
```

Oversized file response:

```json
{
  "detail": "File is too large"
}
```

Possible errors:

- `415`: unsupported file type.
- `413`: uploaded file is larger than 5 MB.
- `422`: missing uploaded file field.

## POST /api/recognition/book-cover

Purpose: accept a book cover image and return a simulated recognition result. Real OCR and AI matching will replace this later.

Allowed content types:

- `image/png`
- `image/jpeg`
- `image/jpg`
- `image/webp`

Sample request:

```text
POST /api/recognition/book-cover
Content-Type: multipart/form-data
file: cover.png
```

Sample response:

```json
{
  "bookId": "sample-001",
  "title": "Atomic Habits",
  "author": "James Clear",
  "publisher": "Avery",
  "category": "Self Development",
  "confidence": "96%",
  "extractedText": "Atomic Habits James Clear Avery",
  "matchSource": "Simulated Week 3 recognition result",
  "fileName": "cover.png",
  "alternativeMatches": [
    {
      "bookId": "sample-005",
      "title": "Deep Work",
      "author": "Cal Newport",
      "confidence": "89%",
      "reason": "Similar self-development category"
    }
  ]
}
```

Possible errors:

- `415`: unsupported file type.
- `422`: missing uploaded file field.

## Week 3 Verification

Before marking Week 3 complete, verify:

- `GET /health` returns `{"status": "ok"}`.
- `/docs` shows Books, Uploads, and Recognition route groups.
- Book list, book detail, and book search endpoints work.
- Valid image uploads are accepted.
- Unsupported uploads are rejected.
- Recognition returns the simulated result shape.
- `python -m pytest` passes from the `Backend` folder.
