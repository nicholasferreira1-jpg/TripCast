import { useState } from 'react';
import TripCard from '../components/TripCard';
import { trips as sampleTrips } from '../utils/sampleData';
import PageContainer from '../components/PageContainer';
import { useTrips } from '../contexts/TripsContext';

function MyTrips() {
    const [trips, setTrips] = useTrips();

    return (
        <PageContainer title="My Trips">
            {trips.length === 0 ? (
                <p>You don't have any trips yet.</p>
            ) : (
                trips.map(trip => (
                    <TripCard key={trip.id} trip={trip} onDelete={handleDelete} />
                ))
            )}
        </PageContainer>
    )
};

export default MyTrips;
