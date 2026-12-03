import { useParams } from 'react-router-dom';
import { trips, countries } from '../utils/sampleData';

function TripDetails() {
    const { tripId } = useParams();
    const trip = trips.find(t => t.id === tripId);

    if (!trip) {
        return (
            <main className="main-content">
                <h2>Trip not found</h2>
            </main>
        );
    }
    return (
        <main className="main-content">
            <div className="content-header">
                <h2>Trip Details</h2>
            </div>
            {trip.stops.map((code, index) => {
                const country = countries.find(c => c.code === code);
                return (
                    <div key={code} className="trip-stop">
                        <h3>{index + 1}. {country.name}</h3>
                        <p>Forecast will load here from Open-Meteo.</p>
                    </div>
                );
            })}
        </main>
    )
}

export default TripDetails;
