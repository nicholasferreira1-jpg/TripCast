import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import PageContainer from '../components/PageContainer';
import { getCountry, getWeather } from '../utils/api';
import ForecastCard from '../components/ForecastCard';

function CountryDetail() {
    const { code } = useParams();
    const [country, setCountry] = useState(null);
    const [weather, setWeather] = useState(null);

    useEffect(() => {
        async function fetchCountry() {
            const countryData = await getCountry(code);
            setCountry(countryData);

            const weatherData = await getWeather(countryData.lat, countryData.lng);
            setWeather(weatherData);
        }
        loadCountry();
    }, [code]);

    if (!country) {
        return null;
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

