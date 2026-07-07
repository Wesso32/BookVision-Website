# Week 2 Frontend MVP Checklist

Week 2 goal: finish the frontend MVP pages with dummy/sample data, verify responsive behavior, and prepare basic frontend testing.

Dates from plan: 10 Jul - 16 Jul 2026

## 1. Recognition Result Layout

Goal: make the recognition result feel like a clear MVP result screen, not just a small temporary message.

Recommended approach: improve the existing result section in `Frontend/src/pages/UploadPage.jsx` first. Add a separate page later only if the upload page becomes too crowded.

<details>
<summary>Show completed checklist</summary>

- [x] Review the planned result layout in `docs/wireframes.md`.
- [x] Decide to keep the result inside `/upload` for now.
- [x] Store simulated recognition result data in `Frontend/src/data/recognition-results.js`.
- [x] Show a clear result heading such as `Best Match`.
- [x] Show the detected book title.
- [x] Show the author.
- [x] Show the publisher.
- [x] Show the category.
- [x] Show the confidence score in a badge or highlighted row.
- [x] Show the uploaded file name.
- [x] Add a placeholder field for extracted text from OCR, even if it is simulated for now.
- [x] Add a placeholder section for alternative matches, even if it only shows 2-3 sample books.
- [x] Keep the `View Book Details` link connected to the selected sample book.
- [x] Add an `Analyze Another Cover` or reset action if needed.
- [x] Handle the empty state before analysis.
- [x] Handle the loading state while analysis is running.
- [x] Make sure the layout works on mobile.
- [x] Run `npm.cmd run build`.
- [x] Run `npm.cmd run lint`.
- [x] Update `docs/project-board.md` when complete.

</details>

Done when:

- A user can upload an image, click analyze, see a clear best-match result, and open the book details page.

## 2. Responsive Navbar Check

Goal: make sure the navbar works on desktop, tablet, and mobile.

Current status: mostly done. A tablet breakpoint was added in `Frontend/src/App.css`.

<details>
<summary>Show completed checklist</summary>

- [x] Confirm desktop layout keeps the logo, navigation, profile, and theme selector readable.
- [x] Add tablet wrapping behavior so navigation does not overflow.
- [x] Keep mobile stacked behavior under the existing small-screen breakpoint.
- [x] Manually check desktop width around `1440px`.
- [x] Manually check laptop width around `1024px`.
- [x] Manually check tablet width around `768px`.
- [x] Manually check mobile width around `390px`.
- [x] Confirm all nav links remain clickable.
- [x] Confirm profile and theme controls remain visible.
- [x] Add results to `docs/week-2-responsive-check.md`.
- [x] Run `npm.cmd run build`.
- [x] Run `npm.cmd run lint`.
- [x] Update `docs/project-board.md` when complete.

</details>

Done when:

- The navbar remains readable and usable on desktop, tablet, and mobile.

## 3. Responsive Testing Notes

Goal: document that the Week 2 frontend pages were checked on different screen sizes.

<details>
<summary>Show completed checklist</summary>

- [x] Create `docs/week-2-responsive-check.md`.
- [x] Add the date of the check.
- [x] Add tested screen sizes:
  - [x] Desktop, around `1440px`.
  - [x] Laptop, around `1024px`.
  - [x] Tablet, around `768px`.
  - [x] Mobile, around `390px`.
- [x] Check `/`.
- [x] Check `/upload`.
- [x] Check `/book-details?bookId=sample-001`.
- [x] Check `/trending`.
- [x] Check `/login`.
- [x] Check `/signup`.
- [x] Check `/profile`.
- [x] Check `/admin`.
- [x] For each page, record:
  - [x] Pass/fail.
  - [x] Any layout issue.
  - [x] Any text overflow.
  - [x] Any horizontal scrolling.
  - [x] Any button or link that is hard to use.
- [x] Fix any obvious layout issues found.
- [x] Update `docs/project-board.md` when complete.

</details>

Done when:

- There is a short responsive QA document showing what was checked and what passed.

## 4. Frontend Component Tests

Goal: add basic confidence that important frontend behavior works.

Recommended tools:

- Vitest
- React Testing Library
- `@testing-library/user-event`
- `jsdom`

<details>
<summary>Show completed checklist</summary>

- [x] Add frontend test dependencies.
- [x] Add a `test` script in `Frontend/package.json`.
- [x] Add a test setup file if needed.
- [x] Add an upload page test file.
- [x] Test that the upload page renders the upload area.
- [x] Test that a non-image file shows an error.
- [x] Test that an image file can be selected.
- [x] Test that clicking `Analyze Cover` shows a loading state.
- [x] Test that the simulated result appears after analysis.
- [x] Add a dashboard test file.
- [x] Test that the trending dashboard renders sample books.
- [x] Test that category filtering changes the visible results.
- [x] Add a theme/nav test if practical.
- [x] Test that the theme selector changes the selected value.
- [x] Run `npm.cmd test`.
- [x] Run `npm.cmd run build`.
- [x] Run `npm.cmd run lint`.
- [x] Update `docs/project-board.md` when complete.

</details>

Done when:

- `npm.cmd test`, `npm.cmd run build`, and `npm.cmd run lint` all pass.

## 5. Upload Validation Polish

Goal: make upload validation clearer and safer before backend upload security exists.

<details>
<summary>Show completed checklist</summary>

- [x] Define a maximum upload size, for example `5 MB`.
- [x] Add a constant in `UploadPage.jsx`, such as `MAX_UPLOAD_SIZE_MB`.
- [x] Check file type using an allowed list instead of only `startsWith('image/')`.
- [x] Allow current formats:
  - [x] PNG
  - [x] JPG
  - [x] JPEG
- [x] Decide whether to allow WebP now.
- [x] If WebP is allowed, update the file input `accept` value.
- [x] Show a clear error when the file is too large.
- [x] Show a clear error when the file type is unsupported.
- [x] Clear old errors when a valid file is selected.
- [x] Keep drag-and-drop behavior working.
- [x] Keep image preview working.
- [x] Keep delete image behavior working.
- [x] Update visible helper text under the upload box.
- [x] Run `npm.cmd run build`.
- [x] Run `npm.cmd run lint`.
- [x] Update `docs/project-board.md` when complete.

</details>

Done when:

- The upload page rejects unsupported files and oversized files with clear messages.

## Suggested Order

1. Finish upload validation polish.
2. Finish recognition result layout.
3. Do responsive manual checks.
4. Write responsive testing notes.
5. Add component tests.

This order keeps the visible frontend behavior stable before writing tests around it.
