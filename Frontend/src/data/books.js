// Purpose: Enrich sample book records and provide reusable lookup collections.

import sampleBooks from './sample-books.json';

const sampleSearchCounts = {
  'sample-001': 1280,
  'sample-002': 1135,
  'sample-003': 980,
  'sample-004': 875,
  'sample-005': 760,
  'sample-006': 690,
  'sample-007': 625,
  'sample-008': 540,
  'sample-009': 515,
  'sample-010': 470,
};

export const books = sampleBooks.map((book, index) => {
  const searchCount = sampleSearchCounts[book.id] ?? Math.max(100, 450 - index * 20);

  return {
    id: book.id,
    title: book.title,
    author: book.author,
    category: book.category,
    publisher: book.publisher,
    publicationYear: book.publication_year,
    year: String(book.publication_year ?? 'Unknown'),
    language: book.language,
    isbn10: book.isbn_10,
    isbn13: book.isbn_13,
    coverImagePath: book.cover_image_path,
    coverUrl: book.cover_url,
    source: book.source,
    notes: book.notes,
    description:
      book.notes ||
      `${book.title} by ${book.author} is part of the BookVision sample library.`,
    confidence: `${Math.max(86, 96 - index)}%`,
    searchCount,
    searches: searchCount,
    status: index < 8 ? 'Published' : 'Draft',
  };
});

export const trendingBooks = books;

export const adminBooks = books.map((book) => ({
  id: book.id,
  title: book.title,
  author: book.author,
  category: book.category,
  status: book.status,
  searches: book.searches,
}));

export function getBookById(bookId) {
  return books.find((book) => book.id === bookId) || books[0];
}

