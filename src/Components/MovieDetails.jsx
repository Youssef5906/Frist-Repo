import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCinema } from '../Context/CinemaContext';

function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, isFavorite, addToFavorites, removeFromFavorites, setSelectedShowtime } = useCinema();
  const movie = movies.find(m => m.id === parseInt(id));
  const [selectedShowtimeId, setSelectedShowtimeId] = useState(null);

  if (!movie) {
    return (
      <div className="container py-5 text-center">
        <h2>Movie not found</h2>
        <Link to="/movies" className="btn btn-primary mt-3">Back to Movies</Link>
      </div>
    );
  }

  const handleFavoriteToggle = () => {
    if (isFavorite(movie.id)) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  const handleBookNow = () => {
    if (!selectedShowtimeId) {
      alert('Please select a showtime');
      return;
    }
    const showtime = movie.showtimes.find(st => st.id === selectedShowtimeId);
    setSelectedShowtime({ movie, showtime });
    navigate(`/movie/${movie.id}/seats`);
  };

  return (
    <div>
     
      <div
        className="position-relative"
        style={{
          backgroundImage: `url(${movie.image})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          minHeight: '500px',
          display: 'flex',
          alignItems: 'flex-end'
        }}
      >
        <div className="overlay position-absolute w-100 h-100" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}></div>
        <div className="container position-relative text-white pb-5">
          <div className="row align-items-end">
            <div className="col-md-4 mb-4 mb-md-0">
              <img
                src={movie.image}
                className="img-fluid rounded shadow"
                alt={movie.title}
                style={{ maxHeight: '400px', objectFit: 'cover' }}
              />
            </div>
            <div className="col-md-8">
              <h1 className="display-4 fw-bold mb-3">{movie.title}</h1>
              <div className="mb-3">
                <span className="badge bg-warning text-dark me-2" style={{ fontSize: '1rem' }}>
                  ⭐ {movie.rating}
                </span>
                <span className="badge bg-secondary me-2">{movie.duration}</span>
                <span className="badge bg-success">${movie.price}</span>
              </div>
              <p className="lead mb-3">{movie.genre}</p>
              <p>{movie.description}</p>
              <div className="mt-4">
                <button
                  className={`btn ${isFavorite(movie.id) ? 'btn-danger' : 'btn-outline-light'} me-2`}
                  onClick={handleFavoriteToggle}
                >
                  <i className={`bi ${isFavorite(movie.id) ? 'bi-heart-fill' : 'bi-heart'}`}></i>
                  {' '}{isFavorite(movie.id) ? 'Remove from Favorites' : 'Add to Favorites'}
                </button>
                <Link to="/movies" className="btn btn-outline-light">
                  Back to Movies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

     
      <div className="container py-5">
        <h2 className="mb-4 fw-bold">Select Showtime</h2>
        <div className="row g-3 mb-4">
          {movie.showtimes.map((showtime) => (
            <div key={showtime.id} className="col-md-3 col-sm-6">
              <div
                className={`card h-100 ${selectedShowtimeId === showtime.id ? 'border-primary border-3' : ''}`}
                style={{ cursor: 'pointer' }}
                onClick={() => setSelectedShowtimeId(showtime.id)}
              >
                <div className="card-body text-center">
                  <h5 className="card-title">{showtime.time}</h5>
                  <p className="card-text text-muted small">{showtime.date}</p>
                  {selectedShowtimeId === showtime.id && (
                    <i className="bi bi-check-circle-fill text-primary"></i>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            className="btn btn-primary btn-lg px-5"
            onClick={handleBookNow}
            disabled={!selectedShowtimeId}
          >
            Select Seats & Book Now
          </button>
        </div>
      </div>
    </div>
  );
}

export default MovieDetails;

