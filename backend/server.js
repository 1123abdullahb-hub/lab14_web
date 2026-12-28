const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

let books = [{ id: 1, title: 'Clean Code', author: 'Robert C. Martin' }];
let nextId = 2;

// View all books
app.get('/api/books', (req, res) => res.json(books));

// Add a book
app.post('/api/books', (req, res) => {
  const { title, author } = req.body || {};
  if (typeof title !== 'string' || typeof author !== 'string' || !title.trim() || !author.trim())
    return res.status(400).json({ message: 'Title and author are required' });
  const book = { id: nextId++, title: title.trim(), author: author.trim() };
  books.push(book);
  res.status(201).json(book);
});

// Delete a book
app.delete('/api/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (!books.some((b) => b.id === id))
    return res.status(404).json({ message: 'Book not found' });
  books = books.filter((b) => b.id !== id);
  res.json({ message: 'Book deleted' });
});

app.listen(5000, () => console.log('API running on http://localhost:5000'));
