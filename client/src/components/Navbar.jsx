import { Link } from 'react-router-dom';
import { useReadingList } from '../context/ReadingListContext.jsx';

export default function Navbar() {
  const { books } = useReadingList();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">Library</Link>
      <div className="navbar-links">
        <Link to="/">Catalog</Link>
        <Link to="/book-space">Book a space</Link>
        <Link to="/login">Login</Link>
        <Link to="/register">Register</Link>
        <span className="reading-count">
          Reading list: {books.length}
        </span>
      </div>
    </nav>
  );
}