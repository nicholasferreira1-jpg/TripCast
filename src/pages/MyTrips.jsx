import TripCard from '../components/TripCard';
import PageContainer from '../components/PageContainer';
import { useTrips } from '../contexts/TripsContext';
import NewTripForm from '../components/NewTripForm';


function MyTrips() {
    const { trips, createTrip, deleteTrip } = useTrips();

    return (
        <PageContainer title="My Trips">
            <NewTripForm onCreate={createTrip} />
            {trips.length === 0 ? (
                <p>You don't have any trips yet.</p>
            ) : (
                trips.map(trip => (
                    <TripCard key={trip.id} trip={trip} onDelete={deleteTrip} />
                ))
            )}
        </PageContainer>
    )
};

export default MyTrips;
