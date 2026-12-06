import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import Register from '../pages/Register';

// Tests for the Register page.
// The form checks the username length, safe characters, password length and matching passwords
// before creating the account, and shows a success message when it works.
describe('Register page - validates new accounts and shows error and success messages', () => {
    // Helper that renders the page with AuthProvider and a router
    const renderRegister = () => {
        render(
            <AuthProvider>
                <MemoryRouter>
                    <Register />
                </MemoryRouter>
            </AuthProvider>
        );
    };

    // Helper that fills in all three fields and clicks Sign Up
    const submitForm = (username, password, confirmPassword) => {
        fireEvent.change(screen.getByLabelText('Username'), { target: { value: username } });
        fireEvent.change(screen.getByLabelText('Password'), { target: { value: password } });
        fireEvent.change(screen.getByLabelText('Confirm password'), { target: { value: confirmPassword } });
        fireEvent.click(screen.getByRole('button', { name: 'Sign Up' }));
    };

    beforeEach(() => {
        localStorage.clear();
    });

    test('shows an error when the username is too short', () => {
        // Arrange - render the page
        renderRegister();

        // Act - use a 2-letter username
        submitForm('ab', 'pass1234', 'pass1234');

        // Assert - the username rule is shown
        expect(screen.getByText('Username must be at least 3 characters.')).toBeInTheDocument();
    });

    test('shows an error when the username has HTML or special characters (XSS protection)', () => {
        // Arrange - render the page
        renderRegister();

        // Act - try to register with an HTML tag in the username
        submitForm('<b>nick</b>', 'pass1234', 'pass1234');

        // Assert - the username is rejected and no account is saved
        expect(screen.getByText('Username can only use letters, numbers and underscores.')).toBeInTheDocument();
        expect(localStorage.getItem('users')).toBeNull();
    });

    test('shows an error when the password is too short', () => {
        // Arrange - render the page
        renderRegister();

        // Act - use a 3-character password
        submitForm('nick', '123', '123');

        // Assert - the password rule is shown
        expect(screen.getByText('Password must be at least 6 characters.')).toBeInTheDocument();
    });

    test('shows an error when the passwords do not match', () => {
        // Arrange - render the page
        renderRegister();

        // Act - type two different passwords
        submitForm('nick', 'pass1234', 'pass9999');

        // Assert - the matching rule is shown
        expect(screen.getByText('Passwords do not match.')).toBeInTheDocument();
    });

    test('creates the account and shows a welcome message', () => {
        // Arrange - render the page
        renderRegister();

        // Act - submit a valid new account
        submitForm('nick', 'pass1234', 'pass1234');

        // Assert - the success message is shown and the user is saved in localStorage
        expect(screen.getByText('Welcome to TripCast, nick!')).toBeInTheDocument();
        expect(JSON.parse(localStorage.getItem('users'))[0].username).toBe('nick');
    });
});