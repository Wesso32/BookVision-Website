// Purpose: Display the selected book's metadata and external store links.
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import coverImage from '../assets/Logowithouttext.png';
import { ApiError, getBookById } from '../api/bookApi.js';

/* This is the Book Details page.
   The user can view detailed information about a specific book, including
   its title, author, description, category, cover image, and stores that sell it. */

const stores = [
  {
    name: 'Amazon',
    price: '$18.99',
    availability: 'Available',
    url: 'https://www.amazon.com',
  },
  {
    name: 'Barnes & Noble',
    price: '$21.50',
    availability: 'Available',
    url: 'https://www.barnesandnoble.com',
  },
  {
    name: 'Bookshop',
    price: '$19.75',
    availability: 'Limited stock',
    url: 'https://bookshop.org',
  },
];

function displayValue(value) {
  if (value === null || value === undefined || value === '') {
    return 'Not available';
  }

  return value;
}

function BookDetailsPage() {
 const [searchParams] = useSearchParams();
const bookId = searchParams.get('bookId')?.trim() || '';

const [book, setBook] = useState(null);
const [status, setStatus] = useState(
  bookId ? 'loading' : 'missing',
);
const [message, setMessage] = useState('');

useEffect(() => {
  let cancelled = false;

  async function loadBook() {
    if (!bookId) {
      setBook(null);
      setStatus('missing');
      setMessage('No book ID was provided.');
      return;
    }

    setStatus('loading');
    setMessage('');

    try {
      const fetchedBook = await getBookById(bookId);

      if (!cancelled) {
        setBook(fetchedBook);
        setStatus('success');
      }
    } catch (error) {
      if (cancelled) {
        return;
      }

      setBook(null);

      if (error instanceof ApiError && error.status === 404) {
        setStatus('not-found');
        setMessage('The requested book was not found.');
        return;
      }

      setStatus('error');
      setMessage(
        error instanceof Error
          ? error.message
          : 'Could not load the book.',
      );
    }
  }

  loadBook();

  return () => {
    cancelled = true;
  };
}, [bookId]);

if (status === 'loading') {
  return (
    <main className="book-details-page">
      <section className="book-details-header" role="status">
        <p className="eyebrow">Book Details</p>
        <h1>Loading book…</h1>
        <p>Please wait while BookVision loads the book information.</p>
      </section>
    </main>
  );
}

if (!book) {
  const heading =
    status === 'missing'
      ? 'Book ID Required'
      : status === 'not-found'
        ? 'Book Not Found'
        : 'Could Not Load Book';

  return (
    <main className="book-details-page">
      <section className="book-details-header" role="alert">
        <p className="eyebrow">Book Details</p>
        <h1>{heading}</h1>
        <p>{message}</p>
        <Link className="secondary-link" to="/upload">
          Return to Upload
        </Link>
      </section>
    </main>
  );
}

const coverImageSource = book.coverUrl || coverImage;
  return (
    <main className="book-details-page">
      {/* Page heading: tells the user they are viewing the selected book details. */}
      <section className="book-details-header">
        <p className="eyebrow">Book Details</p>
        <h1>{book.title}</h1>
        <p>Review the detected book information and available stores.</p>
      </section>

      <section className="book-details-layout">
        {/* Cover image: displays the detected or selected book cover. */}
        <aside className="book-cover-panel">
          <img src={coverImageSource} alt={`${book.title} cover`} />
          <Link className="secondary-link" to="/upload">
            Analyze Another Cover
          </Link>
        </aside>

        {/* Main information: shows title, author, description, and metadata. */}
        <section className="book-info-panel">
          <div className="book-title-row">
            <div>
              <p className="book-category">{displayValue(book.category)}</p>
              <h2>{book.title}</h2>
            </div>
          </div>

          <p className="book-author">by {displayValue(book.author)}</p>
          <p className="book-description">{displayValue(book.description)}</p>

          {/* Metadata list: shows important extra details about the book. */}
          <dl className="book-meta">
            <div>
              <dt>Publisher</dt>
              <dd>{displayValue(book.publisher)}</dd>
            </div>
            <div>
              <dt>Publication Year</dt>
              <dd>{displayValue(book.publicationYear)}</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>{displayValue(book.language)}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{displayValue(book.category)}</dd>
            </div>
            <div>
              <dt>ISBN-10</dt>
              <dd>{displayValue(book.isbn10)}</dd>
            </div>
            <div>
              <dt>ISBN-13</dt>
              <dd>{displayValue(book.isbn13)}</dd>
            </div>
          </dl>
        </section>
      </section>

      {/* Sample stores: these prices and availability values are not live data. */}
      <section className="stores-section">
        <div className="stores-heading">
          <p className="eyebrow">Sample Store Listings</p>
          <h2>Where to Buy</h2>
          <p>
            Prices and availability are sample data and may not reflect current
            store information.
          </p>
        </div>

        <div className="stores-grid">
          {stores.map((store) => (
            <article className="store-card" key={store.name}>
              <div>
                <h3>{store.name}</h3>
                <p>{store.availability}</p>
              </div>
              <strong>{store.price}</strong>
              <a href={store.url} target="_blank" rel="noreferrer">
                View Store
              </a>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

export default BookDetailsPage;
