import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { CinemaProvider } from './Context/CinemaContext';
import Home from './Components/Home';
import Movies from './Components/Movies';
import MovieDetails from './Components/MovieDetails';
import Favorite from './Components/Favorite';
import MyBookings from './Components/MyBookings';
import SeatLayout from './Components/SeatLayout';
import logo from './assets/logo.svg';
import profile from './assets/profile.png';
import './App.css';

function Navigation() {
  const location = useLocation();

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark fixed-top">
      <div className="container">
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <img src={logo} alt="Cinema Logo" height="40" className="me-2" />
          <span className="fw-bold">Cinema Hub</span>
        </Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                to="/"
              >
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/movies' ? 'active' : ''}`}
                to="/movies"
              >
                Movies
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/favorites' ? 'active' : ''}`}
                to="/favorites"
              >
                Favorites
              </Link>
            </li>
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/bookings' ? 'active' : ''}`}
                to="/bookings"
              >
                My Bookings
              </Link>
            </li>
            <li className="nav-item">
              <div className="nav-link">
                <img
                  src={profile}
                  alt="Profile"
                  className="rounded-circle"
                  style={{ width: '35px', height: '35px', objectFit: 'cover' }}
                />
              </div>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <CinemaProvider>
      <Router>
        <div className="app-container">
          <Navigation />
          <main style={{ paddingTop: '76px' }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/movies" element={<Movies />} />
              <Route path="/movie/:id" element={<MovieDetails />} />
              <Route path="/movie/:id/seats" element={<SeatLayout />} />
              <Route path="/favorites" element={<Favorite />} />
              <Route path="/bookings" element={<MyBookings />} />
            </Routes>
          </main>
          <footer className="bg-dark text-light py-4 mt-5">
            <div className="container">
              <div className="row">
                <div className="col-md-6">
                  <h5>Cinema Hub</h5>
                  <p className="mb-0">Your ultimate destination for movies and entertainment.</p>
                </div>
                <div className="col-md-6 text-md-end">
                  <p className="mb-0">&copy; 2024 Cinema Hub. All rights reserved.</p>
                  <div className="mt-2">
                    <a href="#" className="text-light me-3">
                      <i className="bi bi-facebook"></i>
                    </a>
                    <a href="#" className="text-light me-3">
                      <i className="bi bi-twitter"></i>
                    </a>
                    <a href="#" className="text-light">
                      <i className="bi bi-instagram"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </footer>
        </div>
      </Router>
    </CinemaProvider>
  );
}

export default App;
