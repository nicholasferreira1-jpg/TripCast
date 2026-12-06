import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import Login from '../pages/Login';

// Tests for the Login page.
// The form checks that both fields are filled in, shows an error for wrong
// credentials, shows a welcome message when the login works,
// and blocks forms that don't have the right CSRF token.
describe('Login page - validates the form and shows error and success messages', () => {
    // Helper that renders the page with what it needs: AuthProvider for login() and a router for links
    const renderLogin = () => {
        render(
            <AuthProvider>
                <MemoryRouter>
                    <Login />
                </MemoryRouter>
            </AuthProvider>
        );
    };

    // Helper that fills in the form and clicks Log In
    const submitForm = (username, password) => {
        fireEvent.change(screen.getByLabelText('Username'), { target: { value: username } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: password } });
        fireEvent.click(screen.getByRole('button', { name: 'Log In' }));
    };

    beforeEach(() => {
        // Start every test logged out, with no saved CSRF token
        localStorage.clear();
        sessionStorage.clear();
    });

    test('shows an error when the fields are empty', () => {
        // Arrange - render the page
        renderLogin();

        // Act - click Log In without typing anything
        fireEvent.click(screen.getByRole('button', { name: 'Log In' }));

        // Assert - a validation error is shown
        expect(screen.getByText('Please enter both username and password.')).toBeInTheDocument();
    });

    test('shows an error for a wrong username or password', () => {
        // Arrange - render the page
        renderLogin();

        // Act - submit wrong credentials
        submitForm('admin', 'wrongpassword');

        // Assert - the error message from AuthContext is shown
        expect(screen.getByText('Incorrect username or password.')).toBeInTheDocument();
    });

    test('shows a welcome message when the login is correct', () => {
        // Arrange - render the page
        renderLogin();

        // Act - submit the admin credentials
        submitForm('admin', 'admin123');

        // Assert - the success message is shown
        expect(screen.getByText('Welcome back, admin!')).toBeInTheDocument();
    });

    test('blocks the login when the CSRF token does not match (CSRF protection)', () => {
        // Arrange - render the page, then change the saved token,
        // so the token inside the form no longer matches (like a forged request)
        renderLogin();
        sessionStorage.setItem('csrfToken', 'a-different-token');

        // Act - submit correct credentials
        submitForm('admin', 'admin123');

        // Assert - the login is blocked and nobody is logged in
        expect(screen.getByText('Your session has expired. Please refresh the page and try again.')).toBeInTheDocument();
        expect(localStorage.getItem('authToken')).toBeNull();
    });
});