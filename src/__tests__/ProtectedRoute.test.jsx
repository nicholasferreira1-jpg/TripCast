import { render, screen } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import ProtectedRoute from '../components/ProtectedRoute';

// Tests for ProtectedRoute.

describe('ProtectedRoute - blocks pages for guests and users without the right role', () => {
    const saveToken = (username, role) => {
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({ username, role, exp: Date.now() + 60000 }));
        localStorage.setItem('authToken', `${header}.${payload}.mock-signature`);
    };

    const renderAt = (path) => {
        render(
            <AuthProvider>
                <MemoryRouter initialEntries={[path]}>
                    <Routes>
                        <Route path="/" element={<p>Home page</p>} />
                        <Route path="/login" element={<p>Login page</p>} />
                        <Route
                            path="/admin"
                            element={
                                <ProtectedRoute requiredRole="admin">
                                    <p>Admin page</p>
                                </ProtectedRoute>
                            }
                        />
                    </Routes>
                </MemoryRouter>
            </AuthProvider>
        );
    };

    beforeEach(() => {
        // Start every test logged out
        localStorage.clear();
    });

    test('sends a guest to the login page', () => {
        // Act - a guest opens /admin
        renderAt('/admin');

        // Assert - the guest sees the login page instead
        expect(screen.getByText('Login page')).toBeInTheDocument();
        expect(screen.queryByText('Admin page')).not.toBeInTheDocument();
    });

    test('sends a traveler without the admin role to the Home page', () => {
        // Arrange - log in as a regular traveler
        saveToken('nick', 'traveler');

        // Act - the traveler opens /admin
        renderAt('/admin');

        // Assert - the traveler is sent Home
        expect(screen.getByText('Home page')).toBeInTheDocument();
        expect(screen.queryByText('Admin page')).not.toBeInTheDocument();
    });

    test('shows the page to a user with the admin role', () => {
        // Arrange - log in as an admin
        saveToken('admin', 'admin');

        // Act - the admin opens /admin
        renderAt('/admin');

        // Assert - the admin page is shown
        expect(screen.getByText('Admin page')).toBeInTheDocument();
    });
});