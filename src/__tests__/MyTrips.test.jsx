import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import { TripsProvider } from '../contexts/TripsContext';
import MyTrips from '../pages/MyTrips';

describe('My Trips page - lists all trips from TripsContext and lets the user delete them', () => {
    const renderMyTrips = () => {
        render(
            <AuthProvider>
                <TripsProvider>
                    <MemoryRouter>
                        <MyTrips />
                    </MemoryRouter>
                </TripsProvider>
            </AuthProvider>
        );
    };

    beforeEach(() => {
        localStorage.clear();
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({ username: 'nick', role: 'traveler', exp: Date.now() + 60000 }));
        localStorage.setItem('authToken', `${header}.${payload}.mock-signature`);
    });

    test('shows every trip from TripsContext', () => {
        renderMyTrips();

        expect(screen.getByText('Brazil and Peru')).toBeInTheDocument();
        expect(screen.getByText('Summer in Europe')).toBeInTheDocument();
    });

    test('removes a trip from the page when its Delete button is clicked', () => {
        renderMyTrips();
        expect(screen.getByText('Brazil and Peru')).toBeInTheDocument();

        fireEvent.click(screen.getAllByText('Delete')[0]);

        expect(screen.queryByText('Brazil and Peru')).not.toBeInTheDocument();
        expect(screen.getByText('Summer in Europe')).toBeInTheDocument();
    });

    test('shows a message when there are no trips left', () => {
        renderMyTrips();

        fireEvent.click(screen.getAllByText('Delete')[0]);
        fireEvent.click(screen.getAllByText('Delete')[0]);

        expect(screen.getByText("You don't have any trips yet.")).toBeInTheDocument();
    });

    test('creating a trip with the form adds it to the list (critical user flow)', () => {
        renderMyTrips();

        fireEvent.change(screen.getByLabelText('New trip name'), { target: { value: 'Weekend in Mexico' } });
        fireEvent.click(screen.getByRole('button', { name: /Create trip/ }));

        expect(screen.getByRole('heading', { name: 'Weekend in Mexico' })).toBeInTheDocument();
        expect(screen.getByText('0 stops')).toBeInTheDocument();
    });
});