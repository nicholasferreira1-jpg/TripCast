import { useState, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import PageContainer from '../components/PageContainer';
import CountryGrid from '../components/CountryGrid';
import { getCountries } from '../services/countries';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function Explore() {
    const [countries, setCountries] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchCountries = async () => {
            try {
                setLoading(true);
                setError(null);
                const data = await getCountries();
                setCountries(data);
            }   catch(err) {
                setError('Failed to fetch countries. Please try again later.');
                setCountries([]);
            } finally {
                setLoading(false);
            }
    };
        fetchCountries();
}, []);

    const filteredCountries = countries.filter(country =>
        country.name.toLocaleLowerCase().includes(searchText.toLocaleLowerCase())
    );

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