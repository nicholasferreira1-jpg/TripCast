import { renderHook, act } from '@testing-library/react';
import { TripsProvider, useTrips } from '../contexts/TripsContext';

describe('TripsContext (global state) - stores trips and updates them with deleteTrip and addStop', () => {
    const wrapper = ({ children }) => <TripsProvider>{children}</TripsProvider>;

    test('starts with the two sample trips', () => {
        const { result } = renderHook(() => useTrips(), { wrapper });

        expect(result.current.trips).toHaveLength(2);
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
});