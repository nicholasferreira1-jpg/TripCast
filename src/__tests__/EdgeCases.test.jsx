import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter, Routes, Route } from 'react-router-dom';
import { TripsProvider } from '../contexts/TripsContext';
import TripDetail from '../pages/TripDetails';
import NotFound from '../pages/NotFound';
import Explore from '../pages/Explore';
import { getCountries } from '../utils/api';
import { AuthProvider } from '../contexts/AuthContext';

vi.mock('../utils/api');

// Tests for edge cases: unusual situations the app must still handle
describe('Edge cases - missing trips, unknown URLs and searches with no results', () => {
    const renderTripPage = (tripId) => {
        localStorage.clear();
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({ username: 'nick', role: 'traveler', exp: Date.now() + 60000 }));
        localStorage.setItem('authToken', `${header}.${payload}.mock-signature`);

        render(
            <AuthProvider>
                <TripsProvider>
                    <MemoryRouter initialEntries={[`/trips/${tripId}`]}>
                        <Routes>
                            <Route path="/trips/:tripId" element={<TripDetail />} />
                        </Routes>
                    </MemoryRouter>
                </TripsProvider>
            </AuthProvider>
        );
    };

    test('Trip Detail shows the stops of an existing trip in order', () => {
        renderTripPage('1');

        expect(screen.getByText('Brazil and Peru')).toBeInTheDocument();
        expect(screen.getByText('1. Brazil')).toBeInTheDocument();
        expect(screen.getByText('2. Peru')).toBeInTheDocument();
    });

    test('Trip Detail shows "Trip not found" for a trip id that does not exist', () => {
        // Act - open a trip id that is not in TripsContext
        renderTripPage('999');

        // Assert - a friendly message is shown instead of crashing
        expect(screen.getByText('Trip not found')).toBeInTheDocument();
    });
    

    test('an unknown URL shows the 404 page with a link back home', () => {
        render(
            <MemoryRouter initialEntries={['/this-page-does-not-exist']}>
                <Routes>
                    <Route path="/" element={<p>Home page</p>} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </MemoryRouter>
        );

        expect(screen.getByText(/404/)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
    });

    test('Explore shows a message when the search matches no countries', async () => {
        getCountries.mockResolvedValue([
            { code: 'BR', name: 'Brazil', flag: 'br.png', region: 'Americas', capital: 'Brasília' },
            { code: 'PE', name: 'Peru', flag: 'pe.png', region: 'Americas', capital: 'Lima' },
        ]);
        render(
            <MemoryRouter>
                <Explore />
            </MemoryRouter>
        );
        await screen.findByText('Brazil');

        fireEvent.change(screen.getByPlaceholderText('Search by country name...'), { target: { value: 'zzzz' } });

        expect(screen.getByText('No countries found.')).toBeInTheDocument();
    });

    test('Explore search ignores uppercase and lowercase differences', async () => {
        getCountries.mockResolvedValue([
            { code: 'BR', name: 'Brazil', flag: 'br.png', region: 'Americas', capital: 'Brasília' },
            { code: 'PE', name: 'Peru', flag: 'pe.png', region: 'Americas', capital: 'Lima' },
        ]);
        render(
            <MemoryRouter>
                <Explore />
            </MemoryRouter>
        );
        await screen.findByText('Brazil');

        fireEvent.change(screen.getByPlaceholderText('Search by country name...'), { target: { value: 'PERU' } });

        expect(screen.getByText('Peru')).toBeInTheDocument();
        expect(screen.queryByText('Brazil')).not.toBeInTheDocument();
    });
});