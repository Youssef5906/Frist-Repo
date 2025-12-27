import React from 'react';
import { Link } from 'react-router-dom';
import { useCinema } from '../Context/CinemaContext';

function Favorite() {
  const { favorites, removeFromFavorites } = useCinema();

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-4 fw-bold">My Favorite Movies</h1>
          {favorites.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-heart" style={{ fontSize: '4rem', color: '#ccc' }}></i>
              <h3 className="text-muted mt-3">No favorite movies yet</h3>
              <p className="text-muted">Start adding movies to your favorites to see them here!</p>
              <Link to="/movies" className="btn btn-primary mt-3">
                Browse Movies
              </Link>
            </div>
          ) : (
            <>
              <p className="text-muted mb-4">
                You have {favorites.length} favorite movie{favorites.length !== 1 ? 's' : ''}
              </p>
              <div className="row g-4">
                {favorites.map((movie) => (
                  <div key={movie.id} className="col-md-6 col-lg-4">
                    <div className="card h-100 shadow-sm position-relative">
                      <button
                        className="btn btn-link position-absolute top-0 end-0 p-2 z-1"
                        style={{ zIndex: 1 }}
                        onClick={() => removeFromFavorites(movie.id)}
                        title="Remove from favorites"
                      >
                        <i
                          className="bi bi-heart-fill text-danger"
                          style={{ fontSize: '1.5rem' }}
                        ></i>
                      </button>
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
                          <span className="badge bg-success ms-2">${movie.price}</span>
                        </div>
                        <p className="card-text flex-grow-1">{movie.description.substring(0, 120)}...</p>
                        <div className="mt-auto">
                          <Link
                            to={`/movie/${movie.id}`}
                            className="btn btn-primary w-100"
                          >
                            View Details & Book
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

export default Favorite;

