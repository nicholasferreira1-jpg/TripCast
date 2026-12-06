import { useState } from 'react';
import PageContainer from '../components/PageContainer';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { sanitizeInput } from '../utils/Sanitize';
import { getCsrfToken, isValidCsrfToken } from '../utils/csrf';



function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [csrfToken] = useState(getCsrfToken);

    const handleSubmit = (e) => {
        e.preventDefault();

        const formToken = e.target.elements.csrfToken.value;
        if (!isValidCsrfToken(formToken)) {
            setError('Your session has expired. Please refresh the page and try again.');
            return;
        }

        const cleanUsername = sanitizeInput(username);

        if (!cleanUsername || !password) {
            setError(' Please enter both username and password.')
            return;
        }
        const result = login(cleanUsername, password);

        if (!result.success) {
            setError(result.message);
            return;
        }

        // Show the success message, then go to the next page
        setError('');
        setSuccess(result.message);
        setTimeout(() => navigate(from, { replace: true }), 1000);
    };

    return (
    <PageContainer title="Log in">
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
            <label htmlFor='password'>Password</label>
            <input
                id='password'
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            <button type="submit">Log In</button>
            <p className='form-link'>
                Don't have an account? <Link to='/register'>Sign up</Link>
            </p>
        </form>
    </PageContainer>
);
}

export default Login;
