import { useParams } from 'react-router-dom';
import { countries } from '../utils/sampleData';
import PageContainer from '../components/PageContainer';

function CountryDetail() {
    const { code } = useParams();
    const country = countries.find(c => c.code ===  code);

    if(!country) {
        return (
            <main className="main-content">
                <h2>Country not found</h2>
            </main>
        )
    }
  return (
    <PageContainer title={country.name}>
        <img src={country.flag} alt={`Flag of ${country.name}`} className="detail-flag" />
        <p>Capital: {country.capital}</p>
        <p>Region: {country.region}</p>
        <p>Currency: {country.currency}</p>

        <h3> 7-day Forecast</h3>
        <p>WWeather from Open-Meteo</p>

        <button className="add-trip-button">Add to trip</button>
    </PageContainer>
  )
}

export default CountryDetail;

