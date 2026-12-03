import CountryGrid from '../components/CountryGrid';
import { countries } from '../utils/sampleData';
import PageContainer from '../components/PageContainer';

function Home({ contries }) {
    return (
        <PageContainer title="Plan your next trip">
            <h3>Featured destinations</h3>
            <CountryGrid countries={countries}/>        
        </PageContainer>

    )
}

export default Home;