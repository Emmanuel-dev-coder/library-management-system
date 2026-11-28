import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookDetail() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    fetch(`${API_URL}/books/${id}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) {
          throw new Error(res.status === 404 ? 'Book not found' : `Request failed (${res.status})`);
        }
        return res.json();
      })
      .then((result) => {
        setBook(result.data ?? result);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [id]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p className="error">{error}</p>;
  if (!book) return <p>Book not found.</p>;

  return (
    <main>
      <Link to="/">← Back to catalog</Link>
      <h1>{book.title}</h1>
      <h2>by {book.author}</h2>
      <ul className="book-info">
        <li><strong>Genre:</strong> {book.genre?.name ?? 'Unknown'}</li>
        <li><strong>ISBN:</strong> {book.isbn ?? 'Not available'}</li>
        <li><strong>Total copies:</strong> {book.totalCopies}</li>
        <li><strong>Added:</strong> {new Date(book.createdAt).toLocaleDateString()}</li>
      </ul>
    </main>
  );
}