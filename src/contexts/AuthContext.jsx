import { createContext, useContext, useState, useEffect } from 'react';

const tokenLifetime= 60*60*1000;

const defaultUsers = [
    { username: 'admin', password: "admin123", role: 'admin'}
]

// Create a mock JWT: header.payload.signature
function createMockToken(user) {
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
  const payload = btoa(JSON.stringify({
    username: user.username,
    role: user.role,
    exp: Date.now() + tokenLifetime,
  }));
  return `${header}.${payload}.mock-signature`;
}

function readToken(token) {
  try {
    return JSON.parse(atob(token.split('.')[1]));
  } catch {
    return null;
  }
}

// Get every registered user (saved users + the default admin)
function getUsers() {
  const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
  return [...defaultUsers, ...savedUsers];
}

// Check localStorage for a token that has not expired yet
function getSavedUser() {
  const token = localStorage.getItem('authToken');
  const payload = token ? readToken(token) : null;

  if (!payload || payload.exp < Date.now()) {
    localStorage.removeItem('authToken');
    return null;
  }

  return { username: payload.username, role: payload.role, exp: payload.exp, token };
}

// Create the context
const AuthContext = createContext(null);

// Export custom hook for easy access
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}

// AuthProvider component
export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSavedUser);

  // Check if user is authenticated
  const isAuthenticated = user !== null;

  // Login function 
  const login = (username, password) => {
    const account = getUsers().find(u => u.username === username && u.password === password);

    if (!account) {
        return { success: false, message: 'Incorrect username or password.'}
    }
    
    const token = createMockToken(account);
    localStorage.setItem('authToken', token);
    setUser({ username: account.username, role: account.role, exp: readToken(token).exp, token });

    return { success: true, message: `Welcome back, ${account.username}!` };
    // Simulate creating a JWT token
  };

  const register = (username, password) => {
    const usernameTaken = getUsers().some(u => u.username === username);

    if (usernameTaken) {
      return { success: false, message: 'That username is already taken.' };
    }

    const savedUsers = JSON.parse(localStorage.getItem('users')) || [];
    const newUser = { username, password, role: 'traveler' };
    localStorage.setItem('users', JSON.stringify([...savedUsers, newUser]));

    login(username, password);
    return { success: true, message: `Welcome to TripCast, ${username}!` };
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem('authToken');
  };

  // Check if user has a specific role
  const hasRole = (role) => {
    return user?.role === role;
  };

  useEffect(() => {
    if(!user) {
        return;
    }
    const timeLeft = user.exp - Date.now();
    const timer = setTimeout(logout, timeLeft);

    return () => clearTimeout(timer);
  }, [user])
    const value = {
    user,
    isAuthenticated,
    login,
    register,
    logout,
    hasRole,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}