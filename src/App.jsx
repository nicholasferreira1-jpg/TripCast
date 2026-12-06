import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Explore from './pages/Explore';
import CountryDetail from './pages/CountryDetail';
import MyTrips from './pages/MyTrips';
import TripDetail from './pages/TripDetails';
import Login from './pages/Login';
import Admin from './pages/Admin';
import Layout from './components/Layout';
import NotFound from './pages/NotFound';
import { TripsProvider } from './contexts/TripsContext';
import './App.css';
import { AuthProvider } from './contexts/AuthContext';
import Register from './pages/Register';
import ProtectedRoute from './components/ProtectedRoute';


function App() {
  return (
    <AuthProvider>
      <TripsProvider>
        <Router>
          <Layout>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/countries/:code" element={<CountryDetail />} />
              <Route path="/trips" element= {
                <ProtectedRoute>
                  <MyTrips/>
                </ProtectedRoute>
                } 
              />
              <Route path="/trips/:tripId" element={
                <ProtectedRoute>
``                <TripDetail />
                </ProtectedRoute>
                } />
              <Route path="/login" element={<Login />} />
              <Route path="/admin" element={
                <ProtectedRoute requiredRole="admin">
``                <Admin />
                </ProtectedRoute>
                } />
              <Route path="*" element={<NotFound />} />
              <Route path="/register" element={<Register />}/>
            </Routes>
          </Layout>
        </Router>
      </TripsProvider>
    </AuthProvider>
  )
}

export default App
