import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function Navigation() {
  const { user, isAuthenticated, logout, hasRole } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="nav-links">
      <Link to="/" className="nav-link">Home</Link>
      <Link to="/explore" className="nav-link">Explore</Link>

      {/* Only logged-in users see My Trips */}
      {isAuthenticated && (
        <Link to="/trips" className="nav-link">My Trips</Link>
      )}

      {/* Only admins see Admin */}
      {hasRole('admin') && (
        <Link to="/admin" className="nav-link">Admin</Link>
      )}

      <div className="auth-section">
        {isAuthenticated ? (
          <div className="user-info">
            <span className="username">👤 {user.username}</span>
            {hasRole('admin') && <span className="admin-badge">Admin</span>}
            <button onClick={handleLogout} className="logout-button">Log Out</button>
          </div>
        ) : (
          <Link to="/login" className="login-link">Log In</Link>
        )}
      </div>
    </nav>
  );
};

export default Navigation;