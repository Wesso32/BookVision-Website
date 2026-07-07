# BookVision Wireframes

These wireframes describe the planned layout and user flow for the main BookVision pages. They are intentionally simple so the project can move from planning to implementation quickly.

## Shared Layout

```text
[Logo] [Home] [Upload] [Trending] [Login] [Signup] [Admin] [About] [Contact] [Profile]

[Current page content]

[Footer: copyright and social links]
```

## Homepage

Purpose: introduce BookVision and guide the user to upload a book cover.

```text
[BookVision logo]

BookVision headline
Short project description

[Upload Cover button]

Optional feature highlights:
[Recognize books] [View metadata] [Track trends]
```

Main action: user clicks `Upload Cover` and goes to `/upload`.

## Upload Page

Purpose: let the user upload a book cover and see a first recognition result.

```text
Upload a Book Cover
Short instruction text

[Drag and drop upload area]
  - Choose image
  - Supported formats message

[Image preview]
[Analyze Cover button] [Delete Image button]

Analysis Result panel:
  Book Title
  Author
  Publisher
  Category
  Confidence
  Uploaded File

[View Book Details button]
```

Main action: user uploads an image, analyzes it, then opens `/book-details`.

## Book Details Page

Purpose: show full information for the selected or recognized book.

```text
Book Details
Selected book title
Short helper text

[Book cover or placeholder]
[Analyze Another Cover link]

Book info:
  Category
  Title
  Confidence badge
  Author
  Description

Metadata:
  Publisher
  Publication Year
  Language
  Category

Where to Buy:
  [Store card] [Store card] [Store card]
```

Main action: user reviews metadata and source/store links.

## Trending Dashboard

Purpose: show popular searched books and allow filtering.

```text
Trending Dashboard
Top Searched Books
Short dashboard description

Filters:
[Category select] [Year select]

Summary:
[Total Searches] [Books Shown] [Top Book]

Search Ranking table:
Rank | Book | Category | Year | Search Count | Details
```

Main action: user filters books and opens a book details page.

## User Profile

Purpose: let the user manage profile information and preferences.

```text
Profile
User summary

Profile image area
[Upload profile image]

Account fields:
  Name
  Email
  Language
  Theme

Search history:
  Recent searches list

Password form:
  Current password
  New password
  Confirm password
```

Main action: user updates profile settings and reviews history.

## Login Page

Purpose: provide the planned authentication entry point.

```text
Login to BookVision

Email
Password

[Login button]

Link to signup
```

Main action: user signs in after backend auth is implemented.

## Signup Page

Purpose: provide the planned account creation flow.

```text
Join BookVision

Name
Email
Password
Confirm password
Agreement checkbox

[Create account button]

Link to login
```

Main action: user creates an account after backend auth is implemented.

## Admin Page

Purpose: provide a simple management surface for books and users.

```text
Website Management

Summary:
[Total Books] [Published Books] [Total Users] [Active Users] [Total Searches]

Manage Books:
  Add book form
  Books table
  Publish / unpublish / delete actions

Manage Users:
  Add user form
  Users table
  Role / status / delete actions
```

Main action: admin manages sample records in the UI.

## About Page

Purpose: explain the project briefly.

```text
About BookVision
Short project description
```

## Contact Page

Purpose: provide a simple contact placeholder.

```text
Contact BookVision
Short contact message
```
