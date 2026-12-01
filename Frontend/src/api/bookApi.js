const DEFAULT_API_BASE_URL = 'http://127.0.0.1:8000';

export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL
).replace(/\/+$/, '');

export class ApiError extends Error {
  constructor(message, { status = null, detail = null } = {}) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.detail = detail;
  }
}
function detailToMessage(detail) {
  if (typeof detail === 'string') {
    return detail;
  }

  if (Array.isArray(detail)) {
    const messages = detail
      .map((item) => item?.msg)
      .filter(Boolean);

    return messages.join(', ') || null;
  }

  return null;
}

async function requestJson(path, options = {}) {
  let response;

  try {
    response = await fetch(`${API_BASE_URL}${path}`, options);
  } catch {
    throw new ApiError(
      'Could not connect to the BookVision backend. Please try again.',
    );
  }

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      detailToMessage(data?.detail) ||
      `The backend returned an error (${response.status}).`;

    throw new ApiError(message, {
      status: response.status,
      detail: data?.detail,
    });
  }

  if (!data) {
    throw new ApiError('The backend returned an invalid response.', {
      status: response.status,
    });
  }

  return data;
}

export async function recognizeBookCover(file) {
  const formData = new FormData();
  formData.append('file', file);

  return requestJson('/api/recognition/book-cover', {
    method: 'POST',
    body: formData,
  });
}

export function adaptBook(book) {
  return {
    id: book.id,
    title: book.title,
    author: book.author,
    category: book.category,
    publisher: book.publisher,
    publicationYear: book.publication_year,
    language: book.language,
    isbn10: book.isbn_10,
    isbn13: book.isbn_13,
    coverImagePath: book.cover_image_path,
    coverUrl: book.cover_url,
    source: book.source,
    description: book.notes,
    openLibraryWorkId: book.open_library_work_id,
    openLibraryEditionId: book.open_library_edition_id,
    metadataLastSyncedAt: book.metadata_last_synced_at,
    createdAt: book.created_at,
    updatedAt: book.updated_at,
  };
}

export async function getBookById(bookId) {
  const normalizedBookId = String(bookId ?? '').trim();

  if (!normalizedBookId) {
    throw new ApiError('A book ID is required.', {
      status: 400,
    });
  }

  const book = await requestJson(
    `/api/books/${encodeURIComponent(normalizedBookId)}`,
  );

  return adaptBook(book);
}