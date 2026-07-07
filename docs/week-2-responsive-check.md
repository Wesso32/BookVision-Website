# Week 2 Responsive Check

Date checked: 7 July 2026

Status: passed manual visual check.

The code includes responsive CSS for desktop, tablet, and mobile navigation. Manual browser/device checks are complete.

## Screen Sizes To Check Manually

<details>
<summary>Show checked screen sizes</summary>

| Size | Target Width | Status | What to Check |
| --- | ---: | --- | --- |
| Desktop | 1440px | Passed | Header stays in one row, content is centered, no text feels oversized. |
| Laptop | 1024px | Passed | Navbar wraps cleanly, profile/theme controls remain visible. |
| Tablet | 768px | Passed | Navbar uses wrapped layout, no horizontal page scroll. |
| Mobile | 390px | Passed | Header stacks cleanly, links remain tappable, main content fits. |

</details>

## Pages To Check Manually

<details>
<summary>Show checked pages</summary>

| Route | Status | Notes To Fill In |
| --- | --- | --- |
| `/` | Passed | Hero spacing, logo size, and upload button checked. |
| `/upload` | Passed | Upload box, preview image, validation messages, result panel, and alternative matches checked. |
| `/book-details?bookId=sample-001` | Passed | Cover panel, metadata cards, and store cards checked. |
| `/trending` | Passed | Filters, summary cards, and mobile table behavior checked. |
| `/login` | Passed | Form layout and helper card checked. |
| `/signup` | Passed | Desktop two-column and mobile single-column form checked. |
| `/profile` | Passed | Profile image controls, settings form, and history list checked. |
| `/admin` | Passed | Summary cards, tables, and action buttons checked. |

</details>

## Manual Pass Criteria

<details>
<summary>Show pass criteria</summary>

- [x] No unwanted horizontal scrolling on the page itself.
- [x] Header links are readable and clickable.
- [x] Profile link and theme selector stay visible.
- [x] Buttons are easy to tap on mobile.
- [x] Forms do not overflow their containers.
- [x] Long book titles/authors wrap without breaking the layout.
- [x] Tables scroll horizontally only inside their table wrapper when needed.
- [x] Upload preview and recognition result fit on mobile.
- [x] Dark mode remains readable.
- [x] Light mode remains readable.

</details>

## Manual Upload Checks

These are partly covered by automated tests, but should still be visually checked:

<details>
<summary>Show upload checks</summary>

- [x] Upload a valid PNG/JPG/JPEG/WebP under 5 MB.
- [x] Upload a non-image file and confirm the error message is clear.
- [x] Upload an image larger than 5 MB and confirm the error message is clear.
- [x] Click `Analyze Cover` and confirm the loading text appears.
- [x] Confirm `Best Match`, extracted text, and alternative matches look readable.
- [x] Click `Analyze Another Cover` and confirm the page resets cleanly.
- [x] Click `View Book Details` and confirm it opens the matched book.

</details>

## How To Run The Manual Check

Start the frontend:

```bash
cd Frontend
npm.cmd run dev -- --host 0.0.0.0
```

Open the local URL on the computer:

```text
http://localhost:5173/
```

For phone/tablet testing, open the Vite network URL shown in the terminal on a device connected to the same Wi-Fi.
