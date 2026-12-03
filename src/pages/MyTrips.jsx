import { useState } from 'react';
import TripCard from '../components/TripCard';
import { trips as sampleTrips } from '../utils/sampleData';

function MyTrips() {
    const [trips, setTrips] = useState(sampleTrips);

    const handleDelete = (id) => {
        setTrips(trips.filter(trip => trip.id !== id));
    };

    return (
        <main className="main-content">
            <div className="content-header">
                <h2>My Trips</h2>
            </div>

            {trips.length === 0 ? (
                <p>You don't have any trips yet.</p>
            ) : (
                trips.map(trip => (
                    <TripCard key={trip.id} trip={trip} onDelete={handleDelete} />
                ))
            )}

        </main>
    )
};

export default MyTrips;
