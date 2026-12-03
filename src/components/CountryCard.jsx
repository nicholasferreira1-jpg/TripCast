import { Link } from 'react, { usestate }-router-dom';

function CountryCard({ country }) {
  return (
    <Link to={`/countries/${country.code}`} className="country-card">
      <img src={country.flag} alt={`Flag of ${country.name}`} className="country-flag" />
      <div className="country-info">
        <h3>{country.name}</h3>
        <p>{country.region} · {country.capital}</p>
      </div>
    </Link>
  );
};

export default CountryCard;