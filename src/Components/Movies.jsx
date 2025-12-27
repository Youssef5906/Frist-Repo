import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCinema } from '../Context/CinemaContext';

function Movies() {
  const { movies, isFavorite, addToFavorites, removeFromFavorites } = useCinema();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('All');

  const genres = ['All', ...new Set(movies.flatMap(movie => movie.genre.split(', ')))];

  const filteredMovies = movies.filter(movie => {
    const matchesSearch = movie.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         movie.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesGenre = filterGenre === 'All' || movie.genre.includes(filterGenre);
    return matchesSearch && matchesGenre;
  });

  const handleFavoriteToggle = (movie, e) => {
    e.preventDefault();
    if (isFavorite(movie.id)) {
      removeFromFavorites(movie.id);
    } else {
      addToFavorites(movie);
    }
  };

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-4 fw-bold">All Movies</h1>
          
          
          <div className="row g-3 mb-4">
            <div className="col-md-6">
              <div className="input-group">
                <span className="input-group-text">
                  <i className="bi bi-search"></i>
                </span>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Search movies..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-6">
              <select
                className="form-select"
                value={filterGenre}
                onChange={(e) => setFilterGenre(e.target.value)}
              >
                {genres.map(genre => (
                  <option key={genre} value={genre}>{genre}</option>
                ))}
              </select>
            </div>
          </div>

         
          <p className="text-muted">
            Showing {filteredMovies.length} movie{filteredMovies.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>

     
      {filteredMovies.length > 0 ? (
        <div className="row g-4">
          {filteredMovies.map((movie) => (
            <div key={movie.id} className="col-md-6 col-lg-4">
              <div className="card h-100 shadow-sm position-relative">
                <button
                  className="btn btn-link position-absolute top-0 end-0 p-2 z-1"
                  style={{ zIndex: 1 }}
                  onClick={(e) => handleFavoriteToggle(movie, e)}
                  title={isFavorite(movie.id) ? 'Remove from favorites' : 'Add to favorites'}
                >
                  <i
                    className={`bi ${isFavorite(movie.id) ? 'bi-heart-fill text-danger' : 'bi-heart text-white'}`}
                    style={{ fontSize: '1.5rem', textShadow: '0 0 5px rgba(0,0,0,0.8)' }}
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
      ) : (
        <div className="text-center py-5">
          <h3 className="text-muted">No movies found</h3>
          <p className="text-muted">Try adjusting your search or filter criteria.</p>
        </div>
      )}
    </div>
  );
}

export default Movies;

