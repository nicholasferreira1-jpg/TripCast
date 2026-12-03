import CountryCard from './CountryCard';

function CountryGrid({ countries }) {
  if (countries.length === 0) {
    return <p className="empty-state">No countries found.</p>;
  }

  return (
    <div className="card-grid">
      {countries.map(country => (
        <CountryCard key={country.code} country={country} />
      ))}
    </div>
  );
};

export default CountryGrid;