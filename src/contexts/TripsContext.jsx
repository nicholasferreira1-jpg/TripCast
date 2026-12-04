import { createContect, useContext, useState } from "react";
import { trips as sampleTrips } from "../data/sampleData";

const TripsContext = createContect(null);

export function useTrips() {
    const context = useContext(TripsContext);
    if(!context) {
        throw new Error('useTrips must be used within TripsProvider');
    }

    return context;
}

export function TripsProvider({children}) {
    const [trips, setTrips] = useState(sampleTrips);

    const delteTrip = (id) => {
        setTrips(trips.filter(trip => trip.id !== id));
    };

    // Goes through each trip and builds a new list
    // if statement checking if is the correct trip and if the country is already on the list
    // if all pass, it saves a new list with the new trip added
    const addStop = (tripId, countryCode) => {
        setTrips(trips.map( trip =>
            trip.id === tripId && !trip.stops.includes(countryCode) 
            ? {...trip, stops: [...trips.stops,countryCode] }
            :trip
        ));
    };

    const value = {
        trips, 
        deleteTrip,
        addStop
    };

    return (
        <TripsContext.Provider value={value}>
            {children}
        </TripsContext.Provider>
    );
}