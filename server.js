// server.js
const express = require('express');
const app = express();
app.use(express.json());

const PORT = 3000;

// Sample in-memory data
let books = [
  { id: 1, title: "Amma dairy lo konni pagelu", author: "Ravi mantri", available: true },
  { id: 2, title: "Animal form", author: "George Orwell", available: true },
  { id: 3, title: "War and Peace", author: " Leo Tolstoy", available: false },
];

// --- Part A: basic routes ---
// 1) View list of all books
app.get('/books', (req, res) => {
  res.json(books);
});

// 2) (Extra) Add a book - useful for testing
app.post('/books', (req, res) => {
  const { title, author } = req.body;
  const id = books.length ? books[books.length - 1].id + 1 : 1;
  const newBook = { id, title, author, available: true };
  books.push(newBook);
  res.status(201).json(newBook);
});

// --- Part B: path parameter routes ---
// 3) Fetch details about a specific book by id
app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  res.json(book);
});

// 4) Example: user's borrowing history (simple mock)
let userHistories = {
  1: [{ bookId: 2, borrowedOn: '2025-10-01', returnedOn: '2025-10-07' }],
  2: [{ bookId: 3, borrowedOn: '2025-09-10', returnedOn: null }]
};
app.get('/users/:userId/history', (req, res) => {
  const userId = req.params.userId;
  const history = userHistories[userId] || [];
  res.json({ userId, history });
});

// Borrow/return (very simple)
app.post('/books/:id/borrow', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  if (!book.available) return res.status(400).json({ error: 'Book already borrowed' });
  book.available = false;
  res.json({ message: 'Book borrowed', book });
});

app.post('/books/:id/return', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === id);
  if (!book) return res.status(404).json({ error: 'Book not found' });
  book.available = true;
  res.json({ message: 'Book returned', book });
});

app.listen(PORT, () => {
  console.log(`Library API running on http://localhost:${PORT}`);
});
