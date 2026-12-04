import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CountryDetail from './pages/CountryDetail';
import MyTrips from './pages/MyTrips';
import TripDetail from './pages/TripDetail';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Layout from './components/Layout';
import NotFound from './pages/NotFound';
import { TripsProvider } from './contexts/TripsContext';

function App() {
  return (
    <TripsProvider>
    <Router>
        <Layout>
        <Routes>
          <Route path="/" element={<Home />} />          
          <Route path="/explore" element={<Explore />} />
          <Route path="/countries/:code" element={<CountryDetail />} />
          <Route path="/trips" element={<MyTrips />} />
          <Route path="/trips/:tripId" element={<TripDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="*" element={<NotFound/>} />
        </Routes>
        </Layout>
    </Router>
    </TripsProvider>
  )
}

export default App
