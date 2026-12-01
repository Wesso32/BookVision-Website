# Week 6 Full-Stack Integration + Testing Checklist

Week 6 goal: connect the Week 5 recognition pipeline to a complete frontend upload-to-details journey, replace remaining static book-detail data in that journey with backend data, handle every important result state clearly, and verify the integrated application with automated and manual tests.

Dates from the revised project plan: 7 Aug - 13 Aug 2026

Required Week 6 deliverable: a tested full-stack prototype in which a user can upload a real cover, receive a real recognition result, and open the correct database-backed book details when a local match exists.

Preparation status on 14 Jul 2026: the Week 5 backend pipeline is implemented and the upload page can call it locally. Week 6 must turn that initial connection into a reliable end-to-end user flow.

Week 6 core boundary:

- Include the recognition upload flow, API configuration, database-backed book details, result-state UX, contract tests, and end-to-end verification.
- Keep authentication, private profile history, real trending aggregation, admin persistence, live store inventory, deployment, and CLIP request-path integration outside the Week 6 core.
- Do not claim external store prices or availability are live while the store cards remain sample data.

## 1. Confirm the Integration Contract

Goal: agree on the frontend/backend contract and measurable acceptance cases before changing the UI.

<details>
<summary>Show checklist</summary>

- [x] Review `docs/week-5-checklist.md`, `docs/week-5-manual-guide.md`, and the current API schemas.
- [x] Record the successful recognition response fields and which fields may be `null`.
- [x] Record the response shape for `GET /api/books/{book_id}`.
- [x] Record the expected status and message for invalid image, oversized image, no OCR text, no confident match, missing book, and backend failure.
- [x] Confirm that recognition `bookId` is a local BookVision ID only and may be `null` for an external-only result.
- [x] Decide how the frontend will display missing author, publisher, category, cover, and alternatives.
- [x] Define a clear-cover acceptance case that returns a seeded local book.
- [x] Define a non-book or low-confidence acceptance case.
- [x] Define an external-only or missing-local-ID acceptance case.
- [x] Define the maximum time after which the UI should explain that CPU recognition may take longer, without cancelling a valid request prematurely.

</details>

Done when:

- The success, no-match, validation, provider-failure, and local/external result contracts are written down and can be turned directly into tests.

## 2. Centralize Frontend API Configuration

Goal: remove backend URLs and response parsing from page components.

<details>
<summary>Show checklist</summary>

- [x] Add `Frontend/.env.example` with a public Vite API base URL such as `VITE_API_BASE_URL`.
- [x] Keep real local environment files out of Git.
- [x] Add a small API module under `Frontend/src/api/`.
- [x] Build endpoint URLs from the configured base URL instead of hard-coding `http://127.0.0.1:8000` in pages.
- [x] Add a recognition request function that sends `FormData` without manually setting the multipart boundary.
- [x] Add a function for `GET /api/books/{book_id}`.
- [x] Parse FastAPI's `detail` field for failed responses.
- [x] Return consistent frontend errors when the response is not JSON or the backend is unreachable.
- [x] Add an adapter for backend snake_case book fields such as `publication_year`, `cover_url`, and `isbn_13`.
- [x] Avoid silently substituting sample data after a real API request fails.
- [x] Document the local frontend and backend origin values required by CORS.

</details>

Done when:

- Page components call a reusable API layer, local URLs are configurable, and backend errors become safe user-facing messages.

## 3. Harden the Upload and Recognition Flow

Goal: make the existing upload page reliable for real recognition results.

<details>
<summary>Show checklist</summary>

- [x] Move the current recognition `fetch` call from `UploadPage.jsx` into the shared API module.
- [x] Keep frontend file type and 5 MB validation aligned with the backend.
- [x] Clear a previous result when a different image is selected.
- [x] Prevent duplicate submissions while recognition is running.
- [x] Keep the selected preview visible during analysis.
- [x] Show a clear loading state suitable for the recorded 6-14 second CPU response range.
- [x] Display the backend's specific validation or no-match message instead of one generic error.
- [x] Distinguish a controlled no-match from a network or server failure.
- [x] Display safe fallback text for nullable result fields.
- [x] Render an empty alternative list without showing a broken section.
- [x] Use a stable unique key for alternatives even when `bookId` is `null` or duplicated.
- [x] Keep confidence labelled as a prototype match score, not a probability.
- [x] Allow retrying the same image after a temporary failure.
- [x] Confirm reset removes the preview, file input, result, loading state, and error state.

</details>

Done when:

- A user can submit one image, understand the progress and outcome, recover from failures, and start another recognition without refreshing the page.

## 4. Handle Recognition-to-Details Navigation

Goal: navigate only when the recognition result can identify a real local book.

<details>
<summary>Show checklist</summary>

- [x] Show **View Book Details** only when `analysisResult.bookId` is a non-empty local ID.
- [x] Never create a URL such as `/book-details?bookId=null`.
- [x] Keep the recognized metadata visible when an external-only result has no local ID.
- [x] Explain why full local details are unavailable for an external-only result.
- [x] Make local alternative matches navigable when they have a valid `bookId`.
- [x] Keep external-only alternatives non-navigable but readable.
- [ ] Preserve the upload result if the user returns from the details page during the same navigation session, if practical.
- [ ] Verify direct navigation to a valid book details URL.
- [ ] Verify direct navigation with a missing, empty, and unknown `bookId`.

</details>

Done when:

- Every details link contains a valid local ID, while external-only and missing-ID results remain useful without leading to an incorrect book.

## 5. Connect the Book Details Page to the Backend

Goal: replace the static `getBookById()` lookup in the recognized-book journey with `GET /api/books/{book_id}`.

<details>
<summary>Show checklist</summary>

- [ ] Read `bookId` from the route query string.
- [ ] Validate that the parameter is present before requesting data.
- [ ] Fetch the selected book through the shared API module.
- [ ] Add explicit loading, success, not-found, and error states.
- [ ] Stop defaulting an unknown or missing ID to the first sample book.
- [ ] Map `publication_year` to the displayed publication year.
- [ ] Display ISBN-10 and ISBN-13 when available.
- [ ] Use `cover_url` when available and a local placeholder when it is missing.
- [ ] Add useful alt text for the fetched cover.
- [ ] Display safe fallback text for optional description, category, publisher, language, and year fields.
- [ ] Do not show a recognition-confidence badge unless confidence is intentionally passed from the result flow.
- [ ] Label current store links, prices, and availability as sample data or hide them until a real store source exists.
- [ ] Provide a route back to upload from loading-error and not-found states.

</details>

Done when:

- A valid local recognition opens the matching database-backed record, while invalid IDs never show an unrelated sample book.

## 6. Align Backend Contracts for Frontend Use

Goal: make only the small backend changes required for a stable Week 6 client contract.

<details>
<summary>Show checklist</summary>

- [x] Confirm recognition success is validated by `RecognitionResponse`.
- [x] Confirm book detail success is validated by `BookResponse`.
- [x] Confirm nullable fields in both schemas match real database/provider behavior.
- [x] Use consistent HTTP statuses and `detail` messages for validation, no-match, not-found, and service-unavailable cases.
- [x] Confirm CORS permits the documented Vite development origins.
- [x] Avoid adding wildcard production origins with credentials enabled.
- [x] Confirm recognition history is written once per successful recognition request.
- [x] Confirm failed and no-match requests follow the documented history policy.
- [x] Keep external provider IDs out of the local `books.id` and `search_history.book_id` fields.
- [x] Update OpenAPI examples or API documentation if the contract changes.

</details>

Done when:

- The frontend can rely on explicit response schemas, safe errors, correct IDs, and documented CORS behavior.

## 7. Add Frontend Integration Tests

Goal: test the user-visible flow without running real OCR or making live network calls.

<details>
<summary>Show checklist</summary>

- [ ] Test upload success with a mocked recognition response.
- [ ] Test the loading state and disabled submit button while the request is pending.
- [ ] Test backend `detail` rendering for a controlled no-match.
- [ ] Test unsupported and oversized files without sending a request.
- [ ] Test a network failure and retry.
- [ ] Test nullable metadata and an empty alternatives list.
- [ ] Test alternatives with `null` IDs do not cause duplicate-key-dependent behavior.
- [ ] Test that a local result links to its correct book ID.
- [ ] Test that an external-only result does not render a broken details link.
- [ ] Test the details page loading and successful backend response.
- [ ] Test the details page `404` state.
- [ ] Test missing `bookId` without making an API request.
- [ ] Test missing optional metadata and cover fallback behavior.
- [ ] Restore mocked `fetch` or API functions after every test.

</details>

Done when:

- Vitest covers the complete UI state machine and never requires FastAPI, PostgreSQL, EasyOCR, or Open Library to be live.

## 8. Add Backend Contract and Integration Tests

Goal: prove that the endpoints used by the frontend keep the agreed contract.

<details>
<summary>Show checklist</summary>

- [ ] Test recognition success with a real in-memory image and a mocked recognition service.
- [ ] Assert every field required by the frontend is present with the correct type.
- [ ] Test a successful local `bookId` and an external-only `bookId: null` result.
- [ ] Test invalid image bytes.
- [ ] Test unsupported MIME type.
- [ ] Test oversized content.
- [ ] Test controlled no-match and provider/model failure responses.
- [ ] Test `GET /api/books/{book_id}` with a seeded local book.
- [ ] Test `GET /api/books/{book_id}` with an unknown ID.
- [ ] Test nullable book fields in the serialized response.
- [ ] Test that recognition success creates exactly one history row.
- [ ] Test that external-only results do not violate the local book foreign key.
- [ ] Keep real-model tests optional and separately marked.

</details>

Done when:

- Isolated backend tests protect the exact recognition and book-detail behavior consumed by the frontend.

## 9. Run Manual End-to-End and Responsive Checks

Goal: verify the real frontend, backend, database, OCR model, and browser work together.

<details>
<summary>Show checklist</summary>

- [ ] Apply all Alembic migrations and seed the local database.
- [ ] Start PostgreSQL, FastAPI, and Vite using the documented commands.
- [ ] Confirm `/health` and `/docs` load before testing the frontend.
- [ ] Upload a clear seeded-book cover and record the returned title, score, and timing.
- [ ] Open the details page and confirm its ID and metadata match the recognition result.
- [ ] Upload the difficult-cover fixture and record the real behavior.
- [ ] Upload the non-book fixture and confirm a controlled no-match.
- [ ] Test corrupt content, unsupported type, and oversized input.
- [ ] Stop the backend and confirm the frontend shows a useful connection error.
- [ ] Refresh a valid details URL and confirm it still loads from the backend.
- [ ] Test an unknown details ID and confirm no unrelated book appears.
- [ ] Check for browser console errors, failed requests, and object-URL leaks.
- [ ] Verify keyboard-only upload, analyze, reset, and details navigation.
- [ ] Verify visible focus, status announcements, useful image alt text, and readable errors.
- [ ] Check the upload, result, and details layouts on desktop, tablet, and mobile widths.
- [ ] Check the integrated flow in Chrome and Edge; record Safari as unverified if no Safari environment is available.

</details>

Done when:

- The real upload-to-details journey works on the supported local browsers and responsive layouts, and failures are understandable without opening developer tools.

## 10. Complete Week 6 Verification and Documentation

Goal: finish with repeatable commands, recorded evidence, and an honest project status.

<details>
<summary>Show checklist</summary>

- [ ] Run the complete backend test suite.
- [ ] Run the optional real-AI smoke test separately.
- [ ] Run the complete frontend test suite.
- [ ] Run frontend lint.
- [ ] Run the Vite production build.
- [ ] Record pass counts, warnings, recognition timings, and manual fixture results.
- [ ] Update `README.md` to describe the integrated upload-to-details flow.
- [ ] Update `docs/project-board.md` with completed and deferred Week 6 work.
- [ ] Document frontend environment configuration and the two-server local startup order.
- [ ] Document the remaining sample/static areas: trending, profile, admin, and stores.
- [ ] Review `git diff` for accidental unrelated changes.
- [ ] Confirm `.env`, uploaded images, model caches, database credentials, and generated test artifacts are not staged.
- [ ] Mark checklist boxes only when implementation or recorded verification evidence exists.

</details>

Done when:

- Another developer can configure and run both applications, reproduce the upload-to-details flow, run all automated checks, and understand what remains simulated.

## Suggested Seven-Day Order

1. **7 Aug:** freeze success/error contracts and add API environment configuration.
2. **8 Aug:** create the shared frontend API module and harden upload result states.
3. **9 Aug:** implement safe recognition-to-details navigation.
4. **10 Aug:** connect the details page to the database-backed book endpoint.
5. **11 Aug:** add frontend and backend contract tests.
6. **12 Aug:** run real-cover, failure, responsive, accessibility, and browser checks.
7. **13 Aug:** fix integration issues, run all final commands, and update documentation.

## Week 6 Completion Rule

Week 6 is complete only when a real uploaded cover can produce a real backend recognition result, a valid local match opens the correct database-backed details record, external-only and no-match results do not create broken navigation, the important frontend/backend states are tested, and the full local verification suite passes. Authentication, private history, real trending data, admin persistence, live store inventory, deployment, and live CLIP integration remain later work unless the Week 6 core is already complete.
