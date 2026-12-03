import { useState } from 'react';
import SearchBar from '../components/SearchBar';
import CountryCard from '../components/CountryCard';
import { countries } from '../utils/sampleData';

function Explore() {
    const [searchText, setSearchText] = useState('');

    const filteredCountries = countries.filter(country =>
        country.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())
    );

    return (
    <main className="main-content">
        <div className="content-header">
            <h2>Explore countries</h2>
        </div>
        <SearchBar
            value={searchText}
            onChange={setSearchText}
            placeholder="Search by country name..."
            />

        <div className="country-grid">
            {filteredCountries.map(country => (
                <CountryCard key={country.code} country={country} />
            ))}
        </div>
    </main>
  )
};

export default Explore;