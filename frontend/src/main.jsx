import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const API = 'http://localhost:5000/api/books';

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [error, setError] = useState('');

  async function request(url, options) {
    try {
      const res = await fetch(url, options);
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      setError('');
      return data;
    } catch (err) {
      setError(err.message);
      return null;
    }
  }

  async function loadBooks() {
    const data = await request(API);
    if (data) setBooks(data);
  }

  useEffect(() => { loadBooks(); }, []);

  async function addBook(e) {
    e.preventDefault();
    const added = await request(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title, author })
    });
    if (!added) return;
    setTitle('');
    setAuthor('');
    loadBooks();
  }

  async function deleteBook(id) {
    if (await request(`${API}/${id}`, { method: 'DELETE' })) loadBooks();
  }

  return (
    <div className="card">
      <header>
        <h1>Book Manager</h1>
        <p>Add, view and delete your books</p>
      </header>
      <main>
        <form onSubmit={addBook}>
          <input placeholder="Book title" value={title} onChange={(e) => setTitle(e.target.value)} />
          <input placeholder="Author name" value={author} onChange={(e) => setAuthor(e.target.value)} />
          <button className="add" type="submit">Add Book</button>
        </form>
        {error && <p className="error">{error}</p>}
        <h2>All Books ({books.length})</h2>
        {books.length === 0 && <p className="empty">No books yet.</p>}
        <ul>
          {books.map((b) => (
            <li key={b.id}>
              <div><b>{b.title}</b><span>by {b.author}</span></div>
              <button className="delete" onClick={() => deleteBook(b.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);
