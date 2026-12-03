import CountryCard from '../components/CountryCard';
import { countries } from '../utils/sampleData';

function Home({ contries }) {
    return (
        <main className="main-content">
            <div classname="content-header">
                <h2>Plan your next trip</h2>
            </div>

            <h3>Featured destinations</h3>
            <div className="card-grid">
                {countries.map(country => (
                    <CountryCard key={country.code} country={country} />
                ))}
            </div>
        </main>

    )
}

export default Home;