// Purpose: Provide simulated recognition results for offline UI fallbacks.

import { getBookById } from './books.js';

const sampleRecognitionResults = [
  {
    id: 'recognition-sample-001',
    matchedBookId: 'sample-001',
    confidence: '96%',
    extractedText: 'Atomic Habits James Clear Avery',
    matchSource: 'Sample OCR + cover similarity',
    alternativeMatches: [
      {
        bookId: 'sample-005',
        confidence: '89%',
        reason: 'Similar self-development category',
      },
      {
        bookId: 'sample-002',
        confidence: '82%',
        reason: 'Popular non-fiction sample match',
      },
    ],
  },
];

function buildRecognitionResult(sampleResult, fileName) {
  const matchedBook = getBookById(sampleResult.matchedBookId);

  return {
    id: sampleResult.id,
    bookId: matchedBook.id,
    title: matchedBook.title,
    author: matchedBook.author,
    publisher: matchedBook.publisher,
    category: matchedBook.category,
    confidence: sampleResult.confidence,
    extractedText: sampleResult.extractedText,
    matchSource: sampleResult.matchSource,
    fileName,
    alternativeMatches: sampleResult.alternativeMatches.map((match) => {
      const book = getBookById(match.bookId);

      return {
        bookId: book.id,
        title: book.title,
        author: book.author,
        confidence: match.confidence,
        reason: match.reason,
      };
    }),
  };
}

export function getSampleRecognitionResult(fileName) {
  return buildRecognitionResult(sampleRecognitionResults[0], fileName);
}

export const recognitionResults = sampleRecognitionResults;
