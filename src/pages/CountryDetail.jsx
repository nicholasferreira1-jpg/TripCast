import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import { getCountry, getWeather } from '../utils/api';
import ForecastCard from '../components/ForecastCard';

function CountryDetail() {
    const { code } = useParams();
    const [country, setCountry] = useState(null);
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCountry = async () => {
            try {
                setLoading(true);
                setError(null);
                const countryData = await getCountry(code);
                setCountry(countryData);
            }   catch (err) {
                setError('Failed to fetch country details. Please try again later.');
            }   finally {
                setLoading(false);
            };
        };
        fetchCountry();
    }, [code]);

    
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

            <h3> 7-day Forecast in {country.capital}</h3>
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
            <p>WWeather from Open-Meteo</p>

            <button className="add-trip-button">Add to trip</button>
        </PageContainer>
    )
};

export default CountryDetail;

