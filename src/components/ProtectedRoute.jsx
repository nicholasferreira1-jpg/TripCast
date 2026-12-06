import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

function ProtectedRoute({ children, requiredRole }) {
  const { isAuthenticated, hasRole } = useAuth();
  const location = useLocation();

  // If not logged in, go to the login page and remember where the user was going
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location.pathname }} replace />;
  }

  // If the page needs a role the user doesn't have, send them home
  if (requiredRole && !hasRole(requiredRole)) {
    return <Navigate to="/" replace />;
  }

  // If logged in (and has the right role), show the protected page
  return children;
};

export default ProtectedRoute;