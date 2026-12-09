import { Link } from 'react-router-dom';

// Shows one country as a clickable card that links to its detail page.
function CountryCard({ country, temperature }) {
  return (
    <Link to={`/countries/${country.code}`} className="country-card">
      <img src={country.flag} alt={`Flag of ${country.name}`} className="country-flag" />
      <div className="country-info">
        <h3>
          {country.name}
          {temperature !== undefined && <span className="country-temp">{Math.round(temperature)}°F</span>}
        </h3>
        <p>{country.region} · {country.capital}</p>
      </div>
    </Link>
  );
};

export default CountryCard;