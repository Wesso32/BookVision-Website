import { useMemo, useState } from 'react';

/* This is the Admin page.
   The admin has full control over the website, including managing books,
   managing users, changing user roles, and removing unsafe or incorrect data. */

const initialBooks = [
  {
    id: 1,
    title: 'Atomic Habits',
    author: 'James Clear',
    category: 'Self Development',
    status: 'Published',
    searches: 1280,
  },
  {
    id: 2,
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Technology',
    status: 'Published',
    searches: 980,
  },
  {
    id: 3,
    title: 'Draft Book Record',
    author: 'Pending Review',
    category: 'Education',
    status: 'Draft',
    searches: 120,
  },
];

const initialUsers = [
  {
    id: 1,
    name: 'Wessa Admin',
    email: 'admin@bookvision.com',
    role: 'Admin',
    status: 'Active',
  },
  {
    id: 2,
    name: 'BookVision User',
    email: 'user@example.com',
    role: 'User',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Review Account',
    email: 'review@example.com',
    role: 'Moderator',
    status: 'Blocked',
  },
];

function AdminPage() {
  const [books, setBooks] = useState(initialBooks);
  const [users, setUsers] = useState(initialUsers);
  const [bookForm, setBookForm] = useState({
    title: '',
    author: '',
    category: '',
  });
  const [userForm, setUserForm] = useState({
    name: '',
    email: '',
    role: 'User',
  });
  const [adminMessage, setAdminMessage] = useState('');

  const dashboardStats = useMemo(() => {
    const publishedBooks = books.filter((book) => book.status === 'Published').length;
    const activeUsers = users.filter((user) => user.status === 'Active').length;
    const totalSearches = books.reduce((total, book) => total + book.searches, 0);

    return {
      totalBooks: books.length,
      publishedBooks,
      totalUsers: users.length,
      activeUsers,
      totalSearches,
    };
  }, [books, users]);

  // Updates the add-book form.
  function handleBookFormChange(event) {
    const { name, value } = event.target;

    setBookForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
    setAdminMessage('');
  }

  // Adds a new book record to the admin book list.
  function handleAddBook(event) {
    event.preventDefault();

    const newBook = {
      id: Date.now(),
      title: bookForm.title,
      author: bookForm.author,
      category: bookForm.category,
      status: 'Draft',
      searches: 0,
    };

    setBooks((currentBooks) => [newBook, ...currentBooks]);
    setBookForm({ title: '', author: '', category: '' });
    setAdminMessage('Book record added as draft.');
  }

  // Changes a book between Published and Draft status.
  function handleToggleBookStatus(bookId) {
    setBooks((currentBooks) =>
      currentBooks.map((book) => {
        if (book.id !== bookId) {
          return book;
        }

        return {
          ...book,
          status: book.status === 'Published' ? 'Draft' : 'Published',
        };
      }),
    );
    setAdminMessage('Book status updated.');
  }

  // Removes a book from the admin book list.
  function handleDeleteBook(bookId) {
    setBooks((currentBooks) => currentBooks.filter((book) => book.id !== bookId));
    setAdminMessage('Book record deleted.');
  }

  // Updates the add-user form.
  function handleUserFormChange(event) {
    const { name, value } = event.target;

    setUserForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
    setAdminMessage('');
  }

  // Adds a new user account to the admin user list.
  function handleAddUser(event) {
    event.preventDefault();

    const newUser = {
      id: Date.now(),
      name: userForm.name,
      email: userForm.email,
      role: userForm.role,
      status: 'Active',
    };

    setUsers((currentUsers) => [newUser, ...currentUsers]);
    setUserForm({ name: '', email: '', role: 'User' });
    setAdminMessage('User account added.');
  }

  // Changes the role assigned to a user.
  function handleRoleChange(userId, role) {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId
          ? {
              ...user,
              role,
            }
          : user,
      ),
    );
    setAdminMessage('User role updated.');
  }

  // Blocks or activates a user account.
  function handleToggleUserStatus(userId) {
    setUsers((currentUsers) =>
      currentUsers.map((user) => {
        if (user.id !== userId) {
          return user;
        }

        return {
          ...user,
          status: user.status === 'Active' ? 'Blocked' : 'Active',
        };
      }),
    );
    setAdminMessage('User status updated.');
  }

  // Deletes a user account from the admin user list.
  function handleDeleteUser(userId) {
    setUsers((currentUsers) => currentUsers.filter((user) => user.id !== userId));
    setAdminMessage('User account deleted.');
  }

  return (
    <main className="admin-page">
      {/* Page title: explains that this page controls books and users. */}
      <section className="admin-header">
        <p className="eyebrow">Admin Control</p>
        <h1>Website Management</h1>
        <p>Manage books, users, roles, visibility, and account access from one place.</p>
      </section>

      {/* Summary cards: quick admin overview of the whole website. */}
      <section className="admin-summary">
        <article>
          <span>Total Books</span>
          <strong>{dashboardStats.totalBooks}</strong>
        </article>
        <article>
          <span>Published Books</span>
          <strong>{dashboardStats.publishedBooks}</strong>
        </article>
        <article>
          <span>Total Users</span>
          <strong>{dashboardStats.totalUsers}</strong>
        </article>
        <article>
          <span>Active Users</span>
          <strong>{dashboardStats.activeUsers}</strong>
        </article>
        <article>
          <span>Total Searches</span>
          <strong>{dashboardStats.totalSearches.toLocaleString()}</strong>
        </article>
      </section>

      {adminMessage && <p className="admin-message">{adminMessage}</p>}

      <section className="admin-grid">
        {/* Books management: add, publish, unpublish, and delete books. */}
        <div className="admin-panel">
          <div className="panel-heading">
            <h2>Manage Books</h2>
            <p>Add new books and control which books are visible on the website.</p>
          </div>

          <form className="admin-form" onSubmit={handleAddBook}>
            <label>
              Book Title
              <input
                name="title"
                type="text"
                value={bookForm.title}
                onChange={handleBookFormChange}
                required
              />
            </label>

            <label>
              Author
              <input
                name="author"
                type="text"
                value={bookForm.author}
                onChange={handleBookFormChange}
                required
              />
            </label>

            <label>
              Category
              <input
                name="category"
                type="text"
                value={bookForm.category}
                onChange={handleBookFormChange}
                required
              />
            </label>

            <button className="cta-button" type="submit">
              Add Book
            </button>
          </form>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Book</th>
                  <th>Category</th>
                  <th>Status</th>
                  <th>Searches</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {books.map((book) => (
                  <tr key={book.id}>
                    <td>
                      <strong>{book.title}</strong>
                      <span>{book.author}</span>
                    </td>
                    <td>{book.category}</td>
                    <td>
                      <span className={`status-badge ${book.status.toLowerCase()}`}>
                        {book.status}
                      </span>
                    </td>
                    <td>{book.searches.toLocaleString()}</td>
                    <td>
                      <div className="admin-actions">
                        <button
                          type="button"
                          onClick={() => handleToggleBookStatus(book.id)}
                        >
                          {book.status === 'Published' ? 'Unpublish' : 'Publish'}
                        </button>
                        <button
                          className="danger-action"
                          type="button"
                          onClick={() => handleDeleteBook(book.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Users management: add, block, activate, delete, and change roles. */}
        <div className="admin-panel">
          <div className="panel-heading">
            <h2>Manage Users</h2>
            <p>Control user access, roles, and account status.</p>
          </div>

          <form className="admin-form" onSubmit={handleAddUser}>
            <label>
              Name
              <input
                name="name"
                type="text"
                value={userForm.name}
                onChange={handleUserFormChange}
                required
              />
            </label>

            <label>
              Email
              <input
                name="email"
                type="email"
                value={userForm.email}
                onChange={handleUserFormChange}
                required
              />
            </label>

            <label>
              Role
              <select name="role" value={userForm.role} onChange={handleUserFormChange}>
                <option>User</option>
                <option>Moderator</option>
                <option>Admin</option>
              </select>
            </label>

            <button className="cta-button" type="submit">
              Add User
            </button>
          </form>

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>User</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>
                      <strong>{user.name}</strong>
                      <span>{user.email}</span>
                    </td>
                    <td>
                      <select
                        className="role-select"
                        value={user.role}
                        onChange={(event) => handleRoleChange(user.id, event.target.value)}
                      >
                        <option>User</option>
                        <option>Moderator</option>
                        <option>Admin</option>
                      </select>
                    </td>
                    <td>
                      <span className={`status-badge ${user.status.toLowerCase()}`}>
                        {user.status}
                      </span>
                    </td>
                    <td>
                      <div className="admin-actions">
                        <button
                          type="button"
                          onClick={() => handleToggleUserStatus(user.id)}
                        >
                          {user.status === 'Active' ? 'Block' : 'Activate'}
                        </button>
                        <button
                          className="danger-action"
                          type="button"
                          onClick={() => handleDeleteUser(user.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AdminPage;
