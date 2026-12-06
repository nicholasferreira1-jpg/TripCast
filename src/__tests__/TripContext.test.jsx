import { renderHook, act } from '@testing-library/react';
import { AuthProvider } from '../contexts/AuthContext';
import { TripsProvider, useTrips } from '../contexts/TripsContext';

describe('TripsContext (global state) - stores each user\'s trips and updates them with createTrip, deleteTrip and addStop', () => {
    const wrapper = ({ children }) => (
        <AuthProvider>
            <TripsProvider>{children}</TripsProvider>
        </AuthProvider>
    );

    const logInAs = (username, role = 'traveler') => {
        const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
        const payload = btoa(JSON.stringify({ username, role, exp: Date.now() + 60000 }));
        localStorage.setItem('authToken', `${header}.${payload}.mock-signature`);
    };

    beforeEach(() => {
        localStorage.clear();
        logInAs('nick');
    });

    test('a new user starts with the two sample trips as examples', () => {
        const { result } = renderHook(() => useTrips(), { wrapper });

        expect(result.current.trips).toHaveLength(2);
    });

    test('a guest who is not logged in has no trips', () => {
        localStorage.removeItem('authToken');

        const { result } = renderHook(() => useTrips(), { wrapper });

        expect(result.current.trips).toHaveLength(0);
    });

    test('createTrip adds a new empty trip with the given name', () => {
        const { result } = renderHook(() => useTrips(), { wrapper });

        act(() => {
            result.current.createTrip('Weekend in Mexico');
        });

        expect(result.current.trips).toHaveLength(3);
        const newTrip = result.current.trips.find(t => t.name === 'Weekend in Mexico');
        expect(newTrip.stops).toEqual([]);
    });

    test('deleteTrip removes only the trip with the matching id', () => {
        const { result } = renderHook(() => useTrips(), { wrapper });

        act(() => {
            result.current.deleteTrip('1');
        });

        expect(result.current.trips).toHaveLength(1);
        expect(result.current.trips[0].id).toBe('2');
    });

    test('addStop adds a new country to the chosen trip', () => {
        const { result } = renderHook(() => useTrips(), { wrapper });

        act(() => {
            result.current.addStop('2', { code: 'IT', name: 'Italy' });
        });

        const trip = result.current.trips.find(t => t.id === '2');
        expect(trip.stops).toContainEqual({ code: 'IT', name: 'Italy' });
    });

    test('addStop does not add a country that is already in the trip', () => {
        const { result } = renderHook(() => useTrips(), { wrapper });

        act(() => {
            result.current.addStop('1', { code: 'BR', name: 'Brazil' });
        });

        const trip = result.current.trips.find(t => t.id === '1');
        expect(trip.stops).toHaveLength(2);
    });

    test('updates state without mutating the original trips array', () => {
        const { result } = renderHook(() => useTrips(), { wrapper });
        const tripsBefore = result.current.trips;

        act(() => {
            result.current.addStop('2', { code: 'IT', name: 'Italy' });
        });

        expect(result.current.trips).not.toBe(tripsBefore);
        expect(tripsBefore.find(t => t.id === '2').stops).toHaveLength(1);
    });

    test('saves trips in localStorage so they are still there after a refresh', () => {
        const first = renderHook(() => useTrips(), { wrapper });
        act(() => {
            first.result.current.createTrip('Weekend in Mexico');
        });

        const { result } = renderHook(() => useTrips(), { wrapper });

        expect(result.current.trips.some(t => t.name === 'Weekend in Mexico')).toBe(true);
    });

    test('each user only sees their own trips (user-scoped data)', () => {
        const nick = renderHook(() => useTrips(), { wrapper });
        act(() => {
            nick.result.current.createTrip("Nick's secret trip");
        });

        logInAs('maria');
        const { result } = renderHook(() => useTrips(), { wrapper });

        expect(result.current.trips.some(t => t.name === "Nick's secret trip")).toBe(false);
    });
});
