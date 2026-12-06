import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import { useAuth } from '../contexts/AuthContext';
import { sanitizeInput, isValidUsername } from '../utils/Sanitize';
import { getCsrfToken, isValidCsrfToken } from '../utils/csrf';



function Register() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const { register } = useAuth();
  const [csrfToken] = useState(getCsrfToken);
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // CSRF check: the form must send back the token this page created
    const formToken = e.target.elements.csrfToken.value;
    if (!isValidCsrfToken(formToken)) {
      setError('Your session has expired. Please refresh the page and try again.');
      return;
    }

    const cleanUsername = sanitizeInput(username);

    // Validation rules
    if (!cleanUsername || !password || !confirmPassword) {
      setError('Please fill in all fields.');
      return;
    }
    if (cleanUsername.length < 3) {
      setError('Username must be at least 3 characters.');
      return;
    }

    if (!isValidUsername(username.trim())) {
      setError('Username can only use letters, numbers and underscores.');
      return;

    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const result = register(cleanUsername.trim(), password);

    if (!result.success) {
      setError(result.message);
      return;
    }

    setError('');
    setSuccess(result.message);
    setTimeout(() => navigate('/trips', { replace: true }), 1000);
  };

  return (
    <PageContainer title="Create an Account">
      <form className="login-form" onSubmit={handleSubmit} noValidate>
        {error && <p className="form-error">{error}</p>}
        {success && <p className="form-success">{success}</p>}

        <input type="hidden" name="csrfToken" value={csrfToken} />
        <label htmlFor="username">Username</label>
        <input
          id="username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <label htmlFor="confirmPassword">Confirm password</label>
        <input
          id="confirmPassword"
          type="password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <button type="submit">Sign Up</button>

        <p className="form-link">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </form>
    </PageContainer>
  );
};

export default Register;