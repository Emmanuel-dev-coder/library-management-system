import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function BookCard({ book }) {
  const { books, addBook, removeBook } = useReadingList();
  const inList = books.some((b) => b.id === book.id);

  return (
    <div className="book-card">
      <Link to={`/books/${book.id}`} className="book-card-link">
        <h3>{book.title}</h3>
        <p>{book.author}</p>
        {book.genre && <span className="genre-tag">{book.genre.name}</span>}
      </Link>
      <button
        type="button"
        className="list-btn"
        onClick={() => (inList ? removeBook(book.id) : addBook(book))}
      >
        {inList ? 'Remove from list' : 'Add to reading list'}
      </button>
    </div>
  );
}