import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">
      <p>© 2026 TripCast</p>
              <Link to="/register" className="footer-link">Join our TripCast Community</Link>
    </footer>
  );
};

export default Footer;