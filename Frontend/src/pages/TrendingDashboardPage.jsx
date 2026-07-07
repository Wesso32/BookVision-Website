import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

/* This is the Trending Dashboard page.
   It shows the top searched books, their search count, and filters for category
   and year so users can explore what books are most popular. */

const trendingBooks = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Development',
    year: '2024',
    searchCount: 1280,
  },
  {
    id: 2,
    title: 'The Psychology of Money',
    author: 'Morgan Housel',
    category: 'Finance',
    year: '2024',
    searchCount: 1135,
  },
  {
    id: 3,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Technology',
    year: '2025',
    searchCount: 980,
  },
  {
    id: 4,
    title: 'The Alchemist',
    author: 'Paulo Coelho',
    category: 'Fiction',
    year: '2023',
    searchCount: 875,
  },
  {
    id: 5,
    title: 'Deep Work',
    author: 'Cal Newport',
    category: 'Self Development',
    year: '2025',
    searchCount: 760,
  },
  {
    id: 6,
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    category: 'Technology',
    year: '2023',
    searchCount: 690,
  },
];

const categories = ['All Categories', ...new Set(trendingBooks.map((book) => book.category))];
const years = ['All Years', ...new Set(trendingBooks.map((book) => book.year))];

function TrendingDashboardPage() {
  const [selectedCategory, setSelectedCategory] = useState('All Categories');
  const [selectedYear, setSelectedYear] = useState('All Years');

  // Filters books by category and year, then keeps the highest search count first.
  const filteredBooks = useMemo(() => {
    return trendingBooks
      .filter((book) => {
        const matchesCategory =
          selectedCategory === 'All Categories' || book.category === selectedCategory;
        const matchesYear = selectedYear === 'All Years' || book.year === selectedYear;

        return matchesCategory && matchesYear;
      })
      .sort((firstBook, secondBook) => secondBook.searchCount - firstBook.searchCount);
  }, [selectedCategory, selectedYear]);

  const totalSearches = filteredBooks.reduce(
    (total, book) => total + book.searchCount,
    0,
  );
  const topBook = filteredBooks[0];

  return (
    <main className="trending-page">
      {/* Page title: introduces the dashboard purpose. */}
      <section className="trending-header">
        <p className="eyebrow">Trending Dashboard</p>
        <h1>Top Searched Books</h1>
        <p>
          Track the books users search for most and filter the results by
          category or year.
        </p>
      </section>

      {/* Filter controls: lets the user narrow results by category and year. */}
      <section className="dashboard-filters" aria-label="Trending book filters">
        <label>
          Category
          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>

        <label>
          Year
          <select
            value={selectedYear}
            onChange={(event) => setSelectedYear(event.target.value)}
          >
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </label>
      </section>

      {/* Summary cards: quick dashboard numbers for the selected filters. */}
      <section className="dashboard-summary">
        <article>
          <span>Total Searches</span>
          <strong>{totalSearches.toLocaleString()}</strong>
        </article>
        <article>
          <span>Books Shown</span>
          <strong>{filteredBooks.length}</strong>
        </article>
        <article>
          <span>Top Book</span>
          <strong>{topBook ? topBook.title : 'No results'}</strong>
        </article>
      </section>

      {/* Top searched books table: shows rank, title, category, year, and count. */}
      <section className="trending-table-panel">
        <div className="table-heading">
          <h2>Search Ranking</h2>
          <p>{filteredBooks.length} result(s)</p>
        </div>

        {filteredBooks.length === 0 && (
          <p className="empty-result">No books match the selected filters.</p>
        )}

        {filteredBooks.length > 0 && (
          <div className="trending-table-wrap">
            <table className="trending-table">
              <thead>
                <tr>
                  <th>Rank</th>
                  <th>Book</th>
                  <th>Category</th>
                  <th>Year</th>
                  <th>Search Count</th>
                  <th>Details</th>
                </tr>
              </thead>
              <tbody>
                {filteredBooks.map((book, index) => (
                  <tr key={book.id}>
                    <td>#{index + 1}</td>
                    <td>
                      <strong>{book.title}</strong>
                      <span>{book.author}</span>
                    </td>
                    <td>{book.category}</td>
                    <td>{book.year}</td>
                    <td>{book.searchCount.toLocaleString()}</td>
                    <td>
                      <Link to="/book-details">View</Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}

export default TrendingDashboardPage;
