import { Link } from 'react-router-dom';

function TripCard({ trip, onDelete }) {
  return (
    <div className="trip-card">
      <h3>{trip.name}</h3>
      <p>{trip.stops.length} {trip.stops.length === 1 ? 'stop' : 'stops'}</p>      <button className="delete-button" onClick={() => onDelete(trip.id)}>Delete</button>
      <Link to={`/trips/${trip.id}`} className="details-link">Details</Link>
    </div>
  );
};

export default TripCard;