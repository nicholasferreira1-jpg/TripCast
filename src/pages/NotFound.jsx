import {Link} from 'react-router-dom';
import PageContainer from '../components/PageContainer';

function NotFound() {
    return (
        <PageContainer title="404 - Page Not Found">
            <p>Sorry, the page you're looking for doesn't exist.</p>
            <Link to="/" className="home-link">Go back to Home Page</Link>
        </PageContainer>
    )
}

export default NotFound;