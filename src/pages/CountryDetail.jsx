import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import ForecastCard from '../components/ForecastCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { getCountry, getWeather } from '../utils/api';
import { useTrips } from '../contexts/TripsContext';
import { useAuth } from '../contexts/AuthContext';

function CountryDetail() {
    const { code } = useParams();
    const [country, setCountry] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [weatherError, setWeatherError] = useState(null);
    const [selectedTripId, setSelectedTripId] = useState('');
    const [message, setMessage] = useState('');
    const { trips, addStop } = useTrips();
    const { isAuthenticated } = useAuth();

    // Fetch the country details
    useEffect(() => {
        const fetchCountry = async () => {
            try {
                setLoading(true);
                setError(null);
                setWeather(null);
                const countryData = await getCountry(code);
                setCountry(countryData);
            } catch (err) {
                setError('Failed to fetch country details. Please try again later.');
            } finally {
                setLoading(false);
            }
        };

        fetchCountry();
    }, [code]);

    // Fetch the weather separately, after the country has loaded
    useEffect(() => {
        if (!country) {
            return;
        }

        const fetchWeather = async () => {
            try {
                setWeatherError(null);
                const weatherData = await getWeather(country.lat, country.lng);
                setWeather(weatherData);
            } catch (err) {
                setWeatherError('The forecast is not available right now. Please try again later.');
                setWeather(null);
            }
        };

        fetchWeather();
    }, [country]);

    const handleAddToTrip = () => {
        if (!selectedTripId) {
            setMessage('Please choose a trip first.');
            return;
        }

        // Check if this country is already a stop in the chosen trip
        const trip = trips.find(t => t.id === selectedTripId);
        const alreadyAdded = trip.stops.some(stop => stop.code === country.code);

        if (alreadyAdded) {
            setMessage(`${country.name} is already in ${trip.name}.`);
            return;
        }

        addStop(selectedTripId, country);
        setMessage(`${country.name} was added to ${trip.name}!`);
    };

    if (loading) {
        return (
            <main className="main-content">
                <LoadingSpinner />
            </main>
        );
    }

    if (error) {
        return (
            <main className="main-content">
                <ErrorMessage message={error} />
            </main>
        );
    }

    return (
        <PageContainer title={country.name}>
            <img src={country.flag} alt={`Flag of ${country.name}`} className="detail-flag" />
            <p>Capital: {country.capital}</p>
            <p>Region: {country.region}</p>
            <p>Currency: {country.currency}</p>

            <h3>7-day Forecast in {country.capital}</h3>
            {weatherError && <p className="weather-error">{weatherError}</p>}
            {weather && (
                <div className="forecast-list">
                    {weather.daily.time.map((date, index) => (
                        <ForecastCard
                            key={date}
                            date={date}
                            maxTemp={weather.daily.temperature_2m_max[index]}
                            minTemp={weather.daily.temperature_2m_min[index]}
                        />
                    ))}
                </div>
            )}
            <p>Weather from Open-Meteo</p>

            {isAuthenticated ? (
                <div className="add-trip">
                    <select value={selectedTripId} onChange={(e) => setSelectedTripId(e.target.value)}>
                        <option value="">Choose a trip</option>
                        {trips.map(trip => (
                            <option key={trip.id} value={trip.id}>{trip.name}</option>
                        ))}
                    </select>
                    <button className="add-trip-button" onClick={handleAddToTrip}>+ Add to trip</button>
                    {message && <p className="add-trip-message">{message}</p>}
                </div>
            ) : (
                <p className="add-trip">
                    <Link to="/login" state={{ from: `/countries/${code}` }}>Log in</Link> to add {country.name} to a trip.
                </p>
            )}
        </PageContainer>
    );
};

export default CountryDetail;