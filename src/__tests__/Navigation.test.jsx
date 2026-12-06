import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import Navigation from '../components/Navigation';

// Tests for the Navigation component.
// The links change depending on who is logged in: guests see Log In,
// logged-in users see My Trips and Log Out, and only admins see Admin.
describe('Navigation component - shows different links for guests, travelers and admins', () => {
    // Helper that saves a mock token, as if the user had logged in before
    const saveToken = (username, role) => {
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({ username, role, exp: Date.now() + 60000 }));
        localStorage.setItem('authToken', `${header}.${payload}.mock-signature`);
    };

    // Helper that renders the navigation with AuthProvider and a router
    const renderNavigation = () => {
        render(
            <AuthProvider>
                <MemoryRouter>
                    <Navigation />
                </MemoryRouter>
            </AuthProvider>
        );
    };

    beforeEach(() => {
        localStorage.clear();
    });

    test('shows Log In and hides My Trips and Admin for guests', () => {
        // Act - render as a guest (no token saved)
        renderNavigation();

        // Assert - only the public links and Log In are shown
        expect(screen.getByText('Log In')).toBeInTheDocument();
        expect(screen.queryByText('My Trips')).not.toBeInTheDocument();
        expect(screen.queryByText('Admin')).not.toBeInTheDocument();
    });

    test('shows My Trips, the username and Log Out for a traveler, but not Admin', () => {
        // Arrange - log in as a traveler
        saveToken('nick', 'traveler');

        // Act - render the navigation
        renderNavigation();

        // Assert - traveler links are shown, the Admin link is not
        expect(screen.getByText('My Trips')).toBeInTheDocument();
        expect(screen.getByText(/nick/)).toBeInTheDocument();
        expect(screen.getByText('Log Out')).toBeInTheDocument();
        expect(screen.queryByText('Admin')).not.toBeInTheDocument();
    });

    test('shows the Admin link and badge for an admin', () => {
        // Arrange - log in as an admin
        saveToken('admin', 'admin');

        // Act - render the navigation
        renderNavigation();

        // Assert - the Admin link and the Admin badge are both shown
        expect(screen.getAllByText('Admin')).toHaveLength(2);
    });

    test('clicking Log Out logs the user out and removes the token (user interaction)', () => {
        // Arrange - log in as a traveler and render
        saveToken('nick', 'traveler');
        renderNavigation();

        // Act - click Log Out
        fireEvent.click(screen.getByText('Log Out'));

        // Assert - Log In is back and the token is gone
        expect(screen.getByText('Log In')).toBeInTheDocument();
        expect(localStorage.getItem('authToken')).toBeNull();
    });
});