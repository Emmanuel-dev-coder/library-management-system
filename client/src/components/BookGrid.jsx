import { useState, useEffect } from "react";
import BookCard from "./BookCard.jsx";

const API_URL = import.meta.env.VITE_API_URL;

export default function BookGrid({ genreId, search, sort }) {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    const params = new URLSearchParams({ limit: "100" });
    if (genreId) params.append("genreId", genreId);
    if (search) params.append("search", search);

    setLoading(true);
    setError(null);

    fetch(`${API_URL}/books?${params.toString()}`, {
      signal: controller.signal,
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Request failed (${res.status})`);
        return res.json();
      })
      .then((result) => {
        setBooks(result.data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message);
        setLoading(false);
      });

    return () => controller.abort();
  }, [genreId, search]);

  if (loading) {
    return (
      <div className="book-grid" aria-busy="true" aria-label="Loading books">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="skeleton-card">
            <div className="skeleton-line skeleton-title" />
            <div className="skeleton-line skeleton-author" />
            <div className="skeleton-line skeleton-tag" />
          </div>
        ))}
      </div>
    );
  }
  if (error) return <p className="error">Something went wrong: {error}</p>;
  if (books.length === 0) return <p>No books found.</p>;
  const sortedBooks = sort
    ? [...books].sort((a, b) => a[sort].localeCompare(b[sort]))
    : books;

  return (
    <div className="book-grid">
      {sortedBooks.map((book) => (
        <BookCard key={book.id} book={book} />
      ))}
    </div>
  );
}
