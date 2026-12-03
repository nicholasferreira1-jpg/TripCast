import { BrowserRouter as Router, Routes, Route } from 'react, { usestate }-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CountryDetail from './pages/CountryDetail';
import MyTrips from './pages/MyTrips';
import TripDetail from './pages/TripDetail';
import Login from './pages/Login';
import Admin from './pages/Admin';

function App() {
  return (
    <Router>
      <div className="app">
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />          
          <Route path="/explore" element={<Explore />} />
          <Route path="/countries/:code" element={<CountryDetail />} />
          <Route path="/trips" element={<MyTrips />} />
          <Route path="/trips/:tripId" element={<TripDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
