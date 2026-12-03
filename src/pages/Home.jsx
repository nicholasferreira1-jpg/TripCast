import CountryGrid from '../components/CountryGrid';
import { countries } from '../utils/sampleData';
import PageContainer from '../components/PageContainer';
import { useState, useEffect } from 'react';

const FeatureCodes = ['BR','PE', 'FR', 'JP'];

function Home() {
    const [featured, setFeatured] = useState([]);
    useEffect(() => {
        async function fetchFeatured() {
        const countries = await getCountries();
        setFeatured(countries.filter(country => FeatureCodes.includes(country.code)));
        }
    }, []);
    
    return (
        <PageContainer title="Plan your next trip">
            <h3>Featured destinations</h3>
            <CountryGrid countries={countries}/>        
        </PageContainer>

    )
}

export default Home;