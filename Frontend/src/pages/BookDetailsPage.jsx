import { Link } from 'react-router-dom';
import coverImage from '../assets/Logowithouttext.png';

/* This is the Book Details page.
   The user can view detailed information about a specific book, including
   its title, author, description, category, cover image, and stores that sell it. */

const book = {
  title: 'Detected Book Title',
  author: 'Detected Author',
  category: 'Education',
  publisher: 'Detected Publisher',
  language: 'English',
  confidence: '94%',
  coverImage,
  description:
    'This page displays the full information returned after analyzing a book cover. When the CV model is connected, these placeholder details can be replaced with the real detected title, author, category, description, and store availability.',
};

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

function BookDetailsPage() {
  return (
    <main className="book-details-page" font>
      {/* Page heading: tells the user they are viewing the selected book details. */}
      <section className="book-details-header">
        <p className="eyebrow">Book Details</p>
        <h1>{book.title}</h1>
        <p>Review the detected book information and available stores.</p>
      </section>

      <section className="book-details-layout">
        {/* Cover image: displays the detected or selected book cover. */}
        <aside className="book-cover-panel">
          <img src={book.coverImage} alt={`${book.title} cover`} />
          <Link className="secondary-link" to="/upload">
            Analyze Another Cover
          </Link>
        </aside>

        {/* Main information: shows title, author, description, and metadata. */}
        <section className="book-info-panel">
          <div className="book-title-row">
            <div>
              <p className="book-category">{book.category}</p>
              <h2>{book.title}</h2>
            </div>
            <span className="confidence-badge">{book.confidence} match</span>
          </div>

          <p className="book-author">by {book.author}</p>
          <p className="book-description">{book.description}</p>

          {/* Metadata list: shows important extra details about the book. */}
          <dl className="book-meta">
            <div>
              <dt>Publisher</dt>
              <dd>{book.publisher}</dd>
            </div>
            <div>
              <dt>Language</dt>
              <dd>{book.language}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{book.category}</dd>
            </div>
          </dl>
        </section>
      </section>

      {/* Stores section: lists shops where the user can buy the detected book. */}
      <section className="stores-section">
        <div className="stores-heading">
          <p className="eyebrow">Available Stores</p>
          <h2>Where to Buy</h2>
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
