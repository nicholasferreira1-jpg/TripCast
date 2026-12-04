import { useParams } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import { useTrips } from '../contexts/TripsContext';

function TripDetail() {
    const { tripId } = useParams();
    const { trips } = useTrips();
    const trip = trips.find(t => t.id === tripId);

    if (!trip) {
        return (
            <PageContainer title="Trip not found"/>
        );
    }
    return (
        <PageContainer title={trip.name}>
            {trip.stops.map((stop, index) => (
                    <div key={stop.code} className="trip-stop">
                        <h3>{index + 1}. {stop.name}</h3>
                        <p>Forecast will load here from Open-Meteo.</p>
                    </div>
            ))}
        </PageContainer>
    )
}

export default TripDetail;
