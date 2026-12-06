import { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { trips as sampleTrips } from '../utils/sampleData';

// Create the context
const TripsContext = createContext(null);

// Custom hook for easy access
export function useTrips() {
  const context = useContext(TripsContext);
  if (!context) {
    throw new Error('useTrips must be used within TripsProvider');
  }
  return context;
}

// TripsProvider component
export function TripsProvider({ children }) {
  const { user } = useAuth();

  // Every user's trips, organized by username: { nick: [...], admin: [...] }
  const [tripsByUser, setTripsByUser] = useState(
    () => JSON.parse(localStorage.getItem('tripsByUser')) || {}
  );

  // Save to localStorage whenever any trips change, so they survive a refresh
  useEffect(() => {
    localStorage.setItem('tripsByUser', JSON.stringify(tripsByUser));
  }, [tripsByUser]);

  // Only the logged-in user's trips. Guests have none.
  // New users start with the sample trips as examples.
  const username = user?.username;
  const trips = username ? (tripsByUser[username] || sampleTrips) : [];

  // Save a new list of trips for the logged-in user only
  const saveTrips = (newTrips) => {
    setTripsByUser({ ...tripsByUser, [username]: newTrips });
  };

  // Create a new, empty trip
  const createTrip = (name) => {
    const newTrip = { id: Date.now().toString(), name, stops: [] };
    saveTrips([...trips, newTrip]);
    return newTrip;
  };

  // Remove a trip
  const deleteTrip = (id) => {
    saveTrips(trips.filter(trip => trip.id !== id));
  };

  // Add a country to a trip
  const addStop = (tripId, country) => {
    saveTrips(trips.map(trip =>
      trip.id === tripId && !trip.stops.some(stop => stop.code === country.code)
        ? { ...trip, stops: [...trip.stops, { code: country.code, name: country.name }] }
        : trip
    ));
  };

  const value = {
    trips,
    createTrip,
    deleteTrip,
    addStop,
  };

  return (
    <TripsContext.Provider value={value}>
      {children}
    </TripsContext.Provider>
  );
}