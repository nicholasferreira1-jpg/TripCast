import CountryGrid from '../components/CountryGrid';
import PageContainer from '../components/PageContainer';
import { useState, useEffect } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { getCountries } from '../utils/api';

const FeatureCodes = ['BR','PE', 'FR', 'JP'];

function Home() {
    const [featured, setFeatured] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                setLoading(true);
                setError(null);
                const countries = await getCountries();
                setFeatured(countries.filter(country => FeatureCodes.includes(country.code)));
        
            } catch (err) {
                setError('Failed to fetch featured countries. Please try again later.');
                setFeatured([]);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);
    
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
        <PageContainer title="Plan your next trip">
            <h3>Featured destinations</h3>
            <CountryGrid countries={featured}/>        
        </PageContainer>

    )
}

export default Home;