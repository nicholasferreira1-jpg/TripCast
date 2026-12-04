import { Link } from 'react-router-dom';
import Navigation from './Navigation';

function Header() {
  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="app-title">TripCast</Link>
        <Navigation />
      </div>
    </header>
  );
};

export default Header;