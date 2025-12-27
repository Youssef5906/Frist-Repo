import React from 'react';
import { useCinema } from '../Context/CinemaContext';

function MyBookings() {
  const { bookings } = useCinema();

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-4 fw-bold">My Bookings</h1>
          {bookings.length === 0 ? (
            <div className="text-center py-5">
              <i className="bi bi-calendar-x" style={{ fontSize: '4rem', color: '#ccc' }}></i>
              <h3 className="text-muted mt-3">No bookings yet</h3>
              <p className="text-muted">Book a movie to see your bookings here!</p>
            </div>
          ) : (
            <>
              <p className="text-muted mb-4">
                You have {bookings.length} booking{bookings.length !== 1 ? 's' : ''}
              </p>
              <div className="row g-4">
                {bookings.map((booking) => (
                  <div key={booking.id} className="col-md-6">
                    <div className="card h-100 shadow-sm">
                      <div className="row g-0">
                        <div className="col-md-4">
                          <img
                            src={booking.movieImage}
                            className="img-fluid rounded-start h-100"
                            alt={booking.movie}
                            style={{ objectFit: 'cover', minHeight: '200px' }}
                          />
                        </div>
                        <div className="col-md-8">
                          <div className="card-body">
                            <h5 className="card-title">{booking.movie}</h5>
                            <div className="mb-3">
                              <p className="card-text mb-1">
                                <strong><i className="bi bi-clock"></i> Showtime:</strong> {booking.showtime}
                              </p>
                              <p className="card-text mb-1">
                                <strong><i className="bi bi-calendar"></i> Date:</strong> {booking.date}
                              </p>
                              <p className="card-text mb-1">
                                <strong><i className="bi bi-ticket-perforated"></i> Seats:</strong>{' '}
                                {booking.seats.join(', ')}
                              </p>
                              <p className="card-text mb-1">
                                <strong><i className="bi bi-wallet2"></i> Total:</strong>{' '}
                                <span className="text-success fw-bold">${booking.totalPrice.toFixed(2)}</span>
                              </p>
                              <p className="card-text">
                                <small className="text-muted">
                                  <i className="bi bi-calendar-check"></i> Booked on:{' '}
                                  {formatDate(booking.bookingDate)}
                                </small>
                              </p>
                            </div>
                            <div className="mt-auto">
                              <button className="btn btn-outline-primary btn-sm me-2">
                                <i className="bi bi-download"></i> Download Ticket
                              </button>
                              <button className="btn btn-outline-danger btn-sm">
                                <i className="bi bi-x-circle"></i> Cancel
                              </button>
                            </div>
                          </div>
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

export default MyBookings;

