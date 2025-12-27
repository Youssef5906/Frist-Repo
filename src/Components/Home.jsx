import React from 'react';
import { Link } from 'react-router-dom';
import { useCinema } from '../Context/CinemaContext';
import backgroundImage from '../assets/backgroundImage.png';

function Home() {
  const { movies } = useCinema();
  const featuredMovies = movies.slice(0, 3);

  return (
    <div>
      
      <section
        className="hero-section position-relative"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '600px',
          display: 'flex',
          alignItems: 'center'
        }}
      >
        <div className="overlay position-absolute w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}></div>
        <div className="container position-relative text-white text-center">
          <h1 className="display-3 fw-bold mb-4">Welcome to Cinema Hub</h1>
          <p className="lead mb-4">Experience the magic of movies like never before</p>
          <Link to="/movies" className="btn btn-primary btn-lg me-2">
            Browse Movies
          </Link>
          <Link to="/bookings" className="btn btn-outline-light btn-lg">
            My Bookings
          </Link>
        </div>
      </section>

     
      <section className="py-5">
        <div className="container">
          <h2 className="text-center mb-5 fw-bold">Featured Movies</h2>
          <div className="row g-4">
            {featuredMovies.map((movie) => (
              <div key={movie.id} className="col-md-4">
                <div className="card h-100 shadow-sm">
                  <img
                    src={movie.image}
                    className="card-img-top"
                    alt={movie.title}
                    style={{ height: '400px', objectFit: 'cover' }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{movie.title}</h5>
                    <p className="card-text text-muted small">{movie.genre}</p>
                    <div className="mb-3">
                      <span className="badge bg-warning text-dark">
                        ⭐ {movie.rating}
                      </span>
                      <span className="badge bg-secondary ms-2">{movie.duration}</span>
                    </div>
                    <p className="card-text flex-grow-1">{movie.description.substring(0, 100)}...</p>
                    <div className="mt-auto">
                      <Link
                        to={`/movie/${movie.id}`}
                        className="btn btn-primary w-100"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section className="py-5 bg-light">
        <div className="container">
          <div className="row g-4 text-center">
            <div className="col-md-4">
              <div className="p-4">
                <div className="mb-3">
                  <i className="bi bi-ticket-perforated" style={{ fontSize: '3rem', color: '#0d6efd' }}></i>
                </div>
                <h4>Easy Booking</h4>
                <p>Book your favorite movies with just a few clicks. Select your seats and enjoy!</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4">
                <div className="mb-3">
                  <i className="bi bi-heart" style={{ fontSize: '3rem', color: '#dc3545' }}></i>
                </div>
                <h4>Save Favorites</h4>
                <p>Keep track of your favorite movies and never miss a screening.</p>
              </div>
            </div>
            <div className="col-md-4">
              <div className="p-4">
                <div className="mb-3">
                  <i className="bi bi-calendar-check" style={{ fontSize: '3rem', color: '#198754' }}></i>
                </div>
                <h4>Booking History</h4>
                <p>View all your past and upcoming bookings in one place.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;

