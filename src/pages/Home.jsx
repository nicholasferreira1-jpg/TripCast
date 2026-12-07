import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import SearchBar from '../components/SearchBar';
import CountryCard from '../components/CountryCard';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { getCountries, getWeather } from '../utils/api';
import { tips } from '../utils/sampleData';
import { sanitizeInput } from '../utils/sanitize';

const FEATURED_CODES = ['BR', 'PE', 'FR', 'JP'];

function Home() {
    const [featured, setFeatured] = useState([]);
    const [temperatures, setTemperatures] = useState({});
    const [searchText, setSearchText] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                setLoading(true);
                setError(null);
                const countries = await getCountries();
                const featuredCountries = countries.filter(country => FEATURED_CODES.includes(country.code));
                setFeatured(featuredCountries);

                // Get today's high temperature for each featured country
                const weatherResults = await Promise.all(
                    featuredCountries.map(country => getWeather(country.lat, country.lng))
                );
                const temps = {};
                featuredCountries.forEach((country, index) => {
                    temps[country.code] = weatherResults[index].daily.temperature_2m_max[0];
                });
                setTemperatures(temps);
            } catch (err) {
                setError('Failed to fetch featured countries. Please try again later.');
                setFeatured([]);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    // Send the search to the Explore page
    const handleSearch = (e) => {
        e.preventDefault();
        navigate(`/explore?search=${encodeURIComponent(sanitizeInput(searchText))}`);
    };

    return (
        <>
            <section className="hero">
                <h1>Plan your next trip, with the weather built in</h1>
                <p>Explore countries, check the 7-day forecast and build your trip in one place.</p>
                <form className="hero-search" onSubmit={handleSearch}>
                    <SearchBar
                        value={searchText}
                        onChange={setSearchText}
                        placeholder="Search a country..."
                    />
                    <button type="submit" className="hero-button">Search</button>
                </form>
            </section>

            <main className="main-content">
                <section className="home-section">
                    <div className="section-header">
                        <div>
                            <h2>Featured destinations</h2>
                            <p>Hand-picked places to start planning, with today's high temperature.</p>
                        </div>
                        <Link to="/explore" className="see-more">See more →</Link>
                    </div>

                    {loading && <LoadingSpinner />}
                    {error && <ErrorMessage message={error} />}
                    {!loading && !error && (
                        <div className="card-grid">
                            {featured.map(country => (
                                <CountryCard
                                    key={country.code}
                                    country={country}
                                    temperature={temperatures[country.code]}
                                />
                            ))}
                        </div>
                    )}
                </section>

                <section className="home-section">
                    <div className="section-header">
                        <div>
                            <h2>Travel tips</h2>
                            <p>Advice from the TripCast team.</p>
                        </div>
                    </div>

                    <div className="tip-list">
                        {tips.map(tip => (
                            <div key={tip.id} className="tip-card">
                                <h3>{tip.title}</h3>
                                <p>{tip.text}</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </>
    );
};

export default Home;