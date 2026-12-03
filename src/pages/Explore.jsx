import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import { countries } from '../utils/sampleData';
import PageContainer from '../components/PageContainer';
import CountryGrid from '../components/CountryGrid';

function Explore() {
    const [countries, setCountries] = useState([]);
    const [searchText, setSearchText] = useState('');

    useEffect(() => {
        async function fetchCountries() {
            const data = await getCountries();
            setCountries(data);
    }
        fetchCountries();
}, []);

    const filteredCountries = countries.filter(country =>
        country.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())
    );

    return (
        <PageContainer title="Explore countries">
            <SearchBar
                value={searchText}
                onChange={setSearchText}
                placeholder="Search by country name..."
            />
            <CountryGrid countries={filteredCountries} />
        </PageContainer>
    )
};

export default Explore;