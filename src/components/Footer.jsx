import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-links">
        <Link to="/register" className="footer-link">Join our TripCast Community</Link>
        <Link to="/explore" className="footer-link">Explore countries</Link>
        <Link to="/trips" className="footer-link">Plan a trip</Link>
      </div>
      <p>© 2026 TripCast</p>
    </footer>
  );
};

export default Footer;