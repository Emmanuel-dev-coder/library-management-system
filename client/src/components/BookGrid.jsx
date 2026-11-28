import { useState, useEffect } from 'react';
import BookCard from './BookCard.jsx';

const API_URL = import.meta.env.VITE_API_URL;

export default function BookGrid({ genreId, search }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const params = new URLSearchParams({limit:'100'});
    if (genreId) params.append('genreId', genreId);
    if (search) params.append('search', search);

    setLoading(true);
    setError(null);

    fetch(`${API_URL}/books?${params.toString()}`, { signal: controller.signal })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((result) => {
        setBooks(result.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [genreId, search]);

  if (loading) return <p>Loading books...</p>;
  if (error) return <p className="error">Something went wrong: {error}</p>;
  if (books.length === 0) return <p>No books found.</p>;

  return (
    <div className="book-grid">
      {books.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}