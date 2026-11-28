import { Link } from 'react-router-dom';

export default function BookCard({ book }) {
  return (
    <Link to={`/books/${book.id}`} className="book-card">
      <h3>{book.title}</h3>
      <p>{book.author}</p>
      {book.genre && <span className="genre-tag">{book.genre.name}</span>}
    </Link>
  );
}