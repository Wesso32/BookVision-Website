# Week 3 Backend + APIs Checklist

Week 3 goal: create the backend foundation and first API skeletons so the frontend can later connect to real data instead of simulated data.

Dates from plan: 17 Jul - 23 Jul 2026

Recommended stack for this project phase:

- FastAPI
- Pytest
- Postman or similar API client
- Google Books API or Open Library API for metadata planning

## 1. Backend Project Setup

Goal: create a clean backend folder structure that can run a basic FastAPI app.

<details>
<summary>Show checklist</summary>

- [x] Confirm the backend will use FastAPI.
- [x] Create a Python virtual environment for the backend.
- [x] Add backend dependencies:
  - [x] `fastapi`
  - [x] `uvicorn`
  - [x] `python-multipart`
  - [x] `pydantic`
  - [x] `pytest`
  - [x] `httpx`
- [x] Create `Backend/requirements.txt`.
- [x] Create `Backend/app/`.
- [x] Create `Backend/app/main.py`.
- [x] Add a basic FastAPI app instance.
- [x] Add a root route, for example `GET /`.
- [x] Add a health route, for example `GET /health`.
- [x] Confirm the backend runs locally with `uvicorn`.
- [x] Document the backend run command.

</details>

Done when:

- The backend starts locally and returns a successful response from `/health`.

## 2. API Route Structure

Goal: organize the backend so future routes do not all live in one file.

<details>
<summary>Show checklist</summary>

- [x] Create `Backend/app/api/`.
- [x] Create `Backend/app/api/routes/`.
- [x] Create a books route file.
- [x] Create an uploads route file.
- [x] Create a recognition route file.
- [x] Register route files in `main.py`.
- [x] Add route prefixes:
  - [x] `/api/books`
  - [x] `/api/uploads`
  - [x] `/api/recognition`
- [x] Add tags for API docs readability.
- [x] Open FastAPI docs at `/docs`.
- [x] Confirm all route groups appear in Swagger UI.

</details>

Done when:

- The API has separate route modules and FastAPI docs show the route groups.

## 3. Book Search API Skeleton

Goal: create the first API endpoint that returns sample book data.

<details>
<summary>Show checklist</summary>

- [x] Decide where backend sample data will live.
- [x] Add a backend sample books file or reuse a copied backend seed file.
- [x] Create `GET /api/books`.
- [x] Return all sample books.
- [x] Create `GET /api/books/{book_id}`.
- [x] Return one sample book by ID.
- [x] Return `404` if the book ID does not exist.
- [x] Create `GET /api/books/search?q=...`.
- [x] Search by title.
- [x] Search by author.
- [x] Search by category.
- [x] Return an empty list when there are no matches.
- [ ] Add response models with Pydantic.
- [x] Add simple error messages.

</details>

Done when:

- The frontend sample book data has a matching backend API shape ready for future connection.

## 4. Upload Endpoint Skeleton

Goal: create an upload endpoint that validates a file but does not need real AI yet.

<details>
<summary>Show checklist</summary>

- [x] Create `POST /api/uploads/book-cover`.
- [x] Accept one uploaded file.
- [x] Validate the file is present.
- [x] Validate allowed types:
  - [x] PNG
  - [x] JPG
  - [x] JPEG
  - [x] WebP
- [x] Validate maximum file size, matching frontend limit if practical.
- [x] Return a clear error for unsupported files.
- [x] Return a clear error for oversized files.
- [x] Return a temporary upload response with:
  - [x] file name
  - [x] content type
  - [x] size
  - [x] upload accepted status
- [x] Do not permanently store uploaded files yet unless needed.
- [x] Add a comment or note that real storage comes later.

</details>

Done when:

- A valid image upload gets an accepted response, and invalid uploads are rejected safely.

## 5. Recognition Endpoint Skeleton

Goal: create an endpoint that returns a simulated recognition result in the same shape the frontend expects.

<details>
<summary>Show checklist</summary>

- [x] Create `POST /api/recognition/book-cover`.
- [x] Accept an uploaded image file.
- [x] Reuse upload validation rules.
- [x] Return a simulated best match.
- [x] Include:
  - [x] matched book ID
  - [x] title
  - [x] author
  - [x] publisher
  - [x] category
  - [x] confidence
  - [x] extracted text placeholder
  - [x] alternative matches
- [x] Match the frontend recognition result structure where reasonable.
- [x] Add a note that OCR/AI will replace the simulated response in Week 5 or Week 6.

</details>

Done when:

- The frontend could eventually replace `recognition-results.js` with a real API call to this endpoint.

## 6. Metadata API Integration Plan

Goal: prepare for Google Books or Open Library integration without overbuilding it yet.

<details>
<summary>Show checklist</summary>

- [x] Choose first metadata provider: Open Library API.
- [x] Document why that provider is first.
- [x] Create `docs/metadata-api-plan.md`.
- [x] List the endpoint URL to use.
- [x] List required query parameters.
- [x] List expected response fields.
- [x] Map API response fields to local book fields:
  - [x] title
  - [x] author
  - [x] description
  - [x] category
  - [x] publisher
  - [x] publication year
  - [x] ISBN
  - [x] cover URL
- [x] Note API limitations.
- [x] Note fallback behavior if no metadata is found.
- [x] Do not add secret API keys to the repo.

</details>

Done when:

- The project has a clear metadata API plan that can be implemented later.

## 7. Error Handling

Goal: make early API errors predictable and easy for the frontend to display.

<details>
<summary>Show checklist</summary>

- [x] Use consistent error response shape.
- [x] Add `404` for missing book records.
- [x] Add `422` for invalid request data through FastAPI validation.
- [x] Add `415` or `400` for unsupported upload file types.
- [x] Add `413` or `400` for oversized uploads.
- [x] Add clear human-readable error messages.
- [x] Avoid exposing stack traces in normal responses.
- [x] Confirm errors appear clearly in `/docs`.

</details>

Done when:

- API failures return clear status codes and messages.

## 8. Backend Tests

Goal: prove the first API skeleton works before connecting it to the frontend.

<details>
<summary>Show checklist</summary>

- [x] Create `Backend/tests/`.
- [x] Add test setup using FastAPI test client or `httpx`.
- [x] Test `GET /health`.
- [x] Test `GET /api/books`.
- [x] Test `GET /api/books/{book_id}` with a valid ID.
- [x] Test `GET /api/books/{book_id}` with an invalid ID.
- [x] Test `GET /api/books/search?q=...`.
- [x] Test valid upload file.
- [x] Test unsupported upload file.
- [ ] Test oversized upload file if practical.
- [x] Test simulated recognition response.
- [x] Add command documentation for running backend tests.

</details>

Done when:

- Backend tests pass locally with `pytest`.

## 9. API Documentation

Goal: make Week 3 APIs easy to inspect and explain.

<details>
<summary>Show checklist</summary>

- [x] Confirm FastAPI Swagger docs open at `/docs`.
- [x] Confirm ReDoc opens at `/redoc`.
- [x] Add `docs/api-week-3.md`.
- [x] Document each endpoint:
  - [x] method
  - [x] path
  - [x] purpose
  - [x] sample request
  - [x] sample response
  - [x] possible errors
- [x] Add backend run command.
- [x] Add backend test command.
- [x] Update README with backend status.

</details>

Done when:

- A reader can understand and test the first backend APIs without reading the code first.

## 10. Week 3 Final Verification

Goal: close Week 3 with a stable backend foundation.

<details>
<summary>Show checklist</summary>

- [x] Run backend server locally.
- [x] Open `/health`.
- [x] Open `/docs`.
- [x] Test books endpoints.
- [x] Test upload endpoint.
- [x] Test recognition endpoint.
- [x] Run backend tests.
- [x] Run frontend tests to make sure Week 2 remains stable.
- [x] Confirm frontend upload page can call the backend recognition API.
- [x] Update `docs/project-board.md`.
- [x] Update `README.md`.

</details>

Done when:

- Backend skeleton runs, API docs are available, backend tests pass, and project documentation is updated.

## Suggested Order

1. Backend project setup.
2. API route structure.
3. Book search API skeleton.
4. Upload endpoint skeleton.
5. Recognition endpoint skeleton.
6. Error handling.
7. Backend tests.
8. Metadata API integration plan.
9. API documentation.
10. README and project board updates.
