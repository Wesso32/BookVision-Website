# Week 5 AI Recognition MVP Checklist

Week 5 goal: replace the hard-coded recognition result with a backend prototype that extracts cover text, searches book metadata, experiments with CLIP cover similarity, ranks possible matches, and handles known-cover and non-book images safely.

Dates from the revised project plan: 31 Jul - 6 Aug 2026

Required Week 5 deliverable from the plan: an AI/OCR recognition prototype.

Verification status on 13 Jul 2026: the Week 5 MVP deliverable is demonstrated and the final backend/frontend checks pass. Unchecked items below remain explicit hardening or repository-licensing follow-ups.

Recommended implementation choices for this repository:

- EasyOCR in CPU mode for the first English-cover prototype
- Open Library Search API for metadata candidates
- Hugging Face `openai/clip-vit-base-patch32` for the CLIP experiment
- Pillow for decoding and normalizing uploaded images
- PyTorch for EasyOCR and CLIP inference
- Pytest with mocked AI/API services for the normal automated suite

The detailed manual instructions are in `docs/week-5-manual-guide.md`. Checked boxes have implementation or recorded verification evidence; remaining boxes are explicit follow-up work.

## 1. Confirm Scope and Success Criteria

Goal: keep Week 5 small enough to finish and make its result measurable.

<details>
<summary>Show checklist</summary>

- [x] Read the Week 5 row in the revised project plan.
- [x] Keep the Week 5 core limited to OCR, metadata search, a CLIP experiment, ranking, and backend tests.
- [x] Treat full frontend integration as Week 6 work.
- [x] Use pretrained models instead of training a model from scratch.
- [x] Use Arabic and English OCR because the recorded acceptance covers are Arabic.
- [x] Define a known-cover acceptance set with at least three books.
- [x] Define at least one non-book image and one unclear-cover image.
- [x] Require the correct top result for clear known-cover acceptance.
- [x] Return HTTP `404` for low-confidence or no-match results.
- [x] Record that the displayed confidence is a prototype ranking score, not a calibrated probability.

</details>

Done when:

- The Week 5 boundary, sample images, expected results, and no-match behavior are written down before implementation.

## 2. Prepare the AI Environment

Goal: add the AI dependencies without breaking the existing FastAPI environment.

<details>
<summary>Show checklist</summary>

- [x] Confirm the backend virtual environment uses a PyTorch-supported Python version.
- [x] Choose CPU or CUDA installation using the official PyTorch selector.
- [x] Install and verify PyTorch before EasyOCR on Windows.
- [x] Install EasyOCR, Transformers, Pillow, and NumPy.
- [x] Verify `torch`, `easyocr`, `transformers`, `PIL`, and `numpy` import successfully.
- [x] Run a small PyTorch tensor command.
- [x] Record whether CUDA is available, without making CUDA required.
- [x] Add the verified dependency versions to `Backend/requirements.txt`.
- [x] Document that OCR and CLIP model weights download on the first real run.
- [x] Keep model caches, test outputs, and temporary uploads out of Git.

</details>

Done when:

- A clean backend environment can import every Week 5 dependency and the existing tests still start.

## 3. Prepare Representative Test Images

Goal: test recognition with controlled inputs instead of judging it from one convenient image.

<details>
<summary>Show checklist</summary>

- [x] Create `Backend/tests/fixtures/covers/`.
- [x] Add at least three clear cover images that match seeded books.
- [x] Add one rotated, blurry, or low-light cover image.
- [x] Add one non-book image.
- [ ] Use images that you created, photographed, or are permitted to keep in the repository.
- [x] Keep fixture files reasonably small.
- [x] Create a fixture manifest that maps each filename to its expected book ID or `no_match`.
- [x] Do not depend on live network downloads in the normal test suite.

</details>

Done when:

- The same small, documented image set can be reused for OCR, CLIP, ranking, and acceptance checks.

## 4. Decode and Preprocess Uploaded Images

Goal: give OCR and CLIP a valid, consistent RGB image.

<details>
<summary>Show checklist</summary>

- [x] Read the upload bytes only once.
- [x] Enforce the existing 5 MB limit in the recognition route.
- [x] Decode bytes with Pillow instead of trusting the filename or MIME type alone.
- [x] Reject corrupt or unsupported image content safely.
- [x] Apply EXIF orientation.
- [x] Convert the image to RGB.
- [x] Resize large images while preserving aspect ratio.
- [x] Keep preprocessing separate from the FastAPI route.
- [ ] Add tests for valid, corrupt, oversized, and unsupported files.

</details>

Done when:

- Valid JPG, PNG, and WebP files become normalized images, while invalid content fails before reaching an AI model.

## 5. Implement the OCR Prototype

Goal: extract useful title and author text from a book cover.

<details>
<summary>Show checklist</summary>

- [x] Create an OCR service module under `Backend/app/services/`.
- [x] Load the EasyOCR reader once, not once per request.
- [x] Use Arabic and English models with automatic CUDA selection and CPU fallback.
- [x] Pass the normalized image to EasyOCR.
- [x] Keep each detected text fragment and its OCR confidence.
- [x] Remove empty fragments and very low-confidence noise.
- [x] Join useful fragments into a normalized search query.
- [x] Return a structured OCR result instead of a plain untyped string.
- [ ] Test the OCR wrapper with a mocked reader.
- [x] Run a separate manual smoke check against the real model.

</details>

Done when:

- A known cover produces text useful enough to search for its title or author, and OCR failure returns a controlled result.

## 6. Connect Open Library Metadata Search

Goal: turn extracted cover text into possible book metadata matches.

<details>
<summary>Show checklist</summary>

- [x] Create a metadata client under `Backend/app/services/`.
- [x] Send the normalized OCR text to the Open Library Search API.
- [x] Request only the fields BookVision needs.
- [x] Set a clear application `User-Agent`.
- [x] Set connect and response timeouts.
- [x] Limit the number of returned candidates.
- [x] Map Open Library fields into one internal candidate shape.
- [x] Handle missing authors, publishers, ISBN values, subjects, and covers.
- [x] Treat no results as an empty candidate list, not a server crash.
- [x] Handle timeout and provider failure with a safe local fallback.
- [ ] Mock the HTTP response in automated tests.

</details>

Done when:

- OCR text can produce a small, normalized candidate list without leaking provider-specific response details through the application.

## 7. Build a Small CLIP Similarity Experiment

Goal: prove that image embeddings can help distinguish covers when OCR is incomplete.

<details>
<summary>Show checklist</summary>

- [x] Create a CLIP service or experiment module.
- [x] Load the CLIP model and processor once.
- [x] Generate a normalized embedding for an uploaded cover.
- [x] Generate embeddings for the known sample covers.
- [x] Calculate cosine similarity between the upload and each sample cover.
- [x] Sort candidates from highest to lowest similarity.
- [x] Confirm the identical or correct cover ranks first in a basic test.
- [x] Confirm a non-book image does not receive an unquestioned high-confidence match.
- [x] Record CPU inference time and first-run model download behavior.
- [x] Keep CLIP optional in the request path until local cover images or stored embeddings are ready.

</details>

Done when:

- A reproducible sample test shows whether CLIP similarity improves the prototype; full vector-database storage is not required in Week 5.

## 8. Create Ranking and Confidence Logic

Goal: combine available evidence into an explainable top result and alternatives.

<details>
<summary>Show checklist</summary>

- [x] Normalize title, author, and OCR text before comparing them.
- [x] Calculate an OCR/text similarity score.
- [x] Calculate a metadata completeness or agreement score.
- [x] Include CLIP similarity only when a valid image candidate score exists.
- [x] Renormalize weights when CLIP or another signal is unavailable.
- [x] Keep every component score between `0.0` and `1.0`.
- [x] Document the first prototype weights.
- [x] Sort candidates deterministically.
- [x] Return the best match plus a small alternative list.
- [x] Add a minimum-score rule for low-confidence or no-match results.
- [x] Include a human-readable reason for alternative matches.
- [ ] Add unit tests for ranking order, missing signals, ties, and thresholds.

</details>

Done when:

- The same inputs always produce an explainable ranking, and weak evidence does not become a confident match merely because it is the best available candidate.

## 9. Replace the Simulated Backend Result

Goal: make `POST /api/recognition/book-cover` call the real Week 5 pipeline while preserving the useful response fields.

<details>
<summary>Show checklist</summary>

- [x] Add an explicit recognition response schema for the multipart endpoint.
- [x] Keep `bookId`, `title`, `author`, `confidence`, `extractedText`, `matchSource`, `fileName`, and `alternativeMatches` where possible.
- [x] Move recognition orchestration into a service instead of placing it all in the route.
- [x] Validate and preprocess the uploaded image.
- [x] Run OCR.
- [x] Search metadata.
- [x] Rank candidates.
- [x] Keep CLIP outside the live request path until candidate embeddings are stored and validated.
- [x] Return a controlled no-match response below the chosen threshold.
- [x] Store the real extracted text and numeric ranking score in search history.
- [x] Store a nullable local `book_id` if the external result does not map to a seeded book.
- [x] Roll back the database session after a failed history write.
- [x] Avoid returning raw OCR, PyTorch, Pillow, or HTTP exceptions.

</details>

Done when:

- The endpoint result depends on the uploaded image and no longer always returns `sample-001` with `96%` confidence.

## 10. Test and Close Week 5

Goal: demonstrate that the prototype works without making normal tests slow or network-dependent.

<details>
<summary>Show checklist</summary>

- [ ] Replace fake image bytes in route tests with a real in-memory image.
- [ ] Unit-test preprocessing, OCR mapping, metadata mapping, CLIP similarity helpers, and ranking.
- [ ] Mock OCR, CLIP, and Open Library in normal endpoint tests.
- [x] Test a known cover result.
- [x] Test a non-book or low-confidence result.
- [ ] Test corrupt image content.
- [x] Test oversized content.
- [ ] Test external metadata timeout behavior.
- [x] Test that successful recognition stores extracted text and confidence.
- [x] Keep all Week 3 and Week 4 backend tests passing.
- [x] Run at least one real-model smoke test manually.
- [x] Open FastAPI `/docs` and test the endpoint with a real cover.
- [x] Record first-request and warm-request timing.
- [x] Update the README and project board with the real result and limitations.
- [x] Document that CLIP remains an evaluated Week 5 experiment outside the live route.

</details>

Done when:

- Known covers, non-book input, validation failures, dependency failures, and history persistence behave predictably, and the AI/OCR prototype can be demonstrated through FastAPI docs.

## Suggested Seven-Day Order

1. **31 Jul:** confirm scope, acceptance rules, environment, and test images.
2. **1 Aug:** implement image decoding/preprocessing and the OCR wrapper.
3. **2 Aug:** connect and normalize Open Library metadata search.
4. **3 Aug:** run the CLIP sample-cover similarity experiment.
5. **4 Aug:** implement ranking, thresholds, and the recognition orchestrator.
6. **5 Aug:** replace the simulated route and add isolated tests.
7. **6 Aug:** run real-image checks, measure timing, fix issues, and update documentation.

## Week 5 Completion Rule

Week 5 is complete only when the backend can use a real uploaded image to produce OCR text and ranked book candidates, a small CLIP experiment is recorded, known-cover and non-book behavior are tested, and the response is no longer the hard-coded Week 4 result. Full frontend polish and the complete upload-to-details journey remain Week 6 work.
