import { Link } from 'react, { usestate }-router-dom';

function Navigation() {
  return (
    <nav className="nav-links">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/explore" className="nav-link">Explore</Link>
      <Link to="/trips" className="nav-link">My Trips</Link>
      <Link to="/admin" className="nav-link">Admin</Link>
      <Link to="/login" className="nav-link">Log In</Link>
    </nav>
  );
};

export default Navigation;