import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCinema } from '../Context/CinemaContext';

function SeatLayout() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movies, selectedShowtime, addBooking } = useCinema();
  const movie = movies.find(m => m.id === parseInt(id));
  
  
  const rows = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
  const seatsPerRow = 12;
  const [selectedSeats, setSelectedSeatsLocal] = useState([]);
  const [occupiedSeats] = useState([
    'A3', 'A4', 'A5', 'B7', 'B8', 'C2', 'C3', 'D5', 'D6', 'E9', 'E10', 'F4', 'G11', 'G12'
  ]);

  if (!movie || !selectedShowtime) {
    return (
      <div className="container py-5 text-center">
        <h2>Please select a showtime first</h2>
        <Link to={`/movie/${id}`} className="btn btn-primary mt-3">Go Back</Link>
      </div>
    );
  }

  const toggleSeat = (seatId) => {
    if (occupiedSeats.includes(seatId)) return; 
    
    setSelectedSeatsLocal(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(s => s !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const getSeatClass = (seatId) => {
    if (occupiedSeats.includes(seatId)) return 'bg-secondary';
    if (selectedSeats.includes(seatId)) return 'bg-success';
    return 'bg-light border';
  };

  const totalPrice = selectedSeats.length * movie.price;

  const handleConfirmBooking = () => {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat');
      return;
    }

    const booking = {
      movie: movie.title,
      showtime: selectedShowtime.showtime.time,
      date: selectedShowtime.showtime.date,
      seats: selectedSeats,
      totalPrice: totalPrice,
      movieImage: movie.image
    };

    addBooking(booking);
    setSelectedSeatsLocal([]);
    alert(`Booking confirmed! ${selectedSeats.length} seat(s) for ${movie.title} at ${booking.showtime}`);
    navigate('/bookings');
  };

  return (
    <div className="container py-5">
      <div className="row mb-4">
        <div className="col-12">
          <h1 className="mb-3 fw-bold">Select Your Seats</h1>
          <div className="card mb-4">
            <div className="card-body">
              <h5 className="card-title">{movie.title}</h5>
              <p className="card-text mb-0">
                <strong>Showtime:</strong> {selectedShowtime.showtime.time} | 
                <strong> Date:</strong> {selectedShowtime.showtime.date}
              </p>
            </div>
          </div>
        </div>
      </div>

     
      <div className="text-center mb-5">
        <div className="bg-dark text-white py-3 rounded">
          <h4 className="mb-0">SCREEN</h4>
        </div>
      </div>

     
      <div className="row justify-content-center mb-5">
        <div className="col-12">
          <div className="seat-layout">
            {rows.map((row) => (
              <div key={row} className="row mb-2 justify-content-center">
                <div className="col-auto me-3 d-flex align-items-center">
                  <strong>{row}</strong>
                </div>
                {Array.from({ length: seatsPerRow }, (_, i) => {
                  const seatNumber = i + 1;
                  const seatId = `${row}${seatNumber}`;
                  const isOccupied = occupiedSeats.includes(seatId);
                  const isSelected = selectedSeats.includes(seatId);

                  return (
                    <div key={seatNumber} className="col-auto">
                      <div
                        className={`seat ${getSeatClass(seatId)} ${
                          !isOccupied ? 'cursor-pointer' : ''
                        }`}
                        style={{
                          width: '35px',
                          height: '35px',
                          borderRadius: '4px',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          margin: '2px',
                          cursor: isOccupied ? 'not-allowed' : 'pointer',
                          opacity: isOccupied ? 0.5 : 1
                        }}
                        onClick={() => !isOccupied && toggleSeat(seatId)}
                        title={isOccupied ? 'Occupied' : seatId}
                      >
                        {isSelected && <i className="bi bi-check text-white"></i>}
                        {!isSelected && !isOccupied && (
                          <small className="text-dark">{seatNumber}</small>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>

      
      <div className="row justify-content-center mb-4">
        <div className="col-md-8">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title">Legend</h6>
              <div className="d-flex gap-4 flex-wrap">
                <div className="d-flex align-items-center">
                  <div
                    className="bg-light border"
                    style={{ width: '20px', height: '20px', borderRadius: '4px' }}
                  ></div>
                  <span className="ms-2">Available</span>
                </div>
                <div className="d-flex align-items-center">
                  <div
                    className="bg-success"
                    style={{ width: '20px', height: '20px', borderRadius: '4px' }}
                  ></div>
                  <span className="ms-2">Selected</span>
                </div>
                <div className="d-flex align-items-center">
                  <div
                    className="bg-secondary"
                    style={{ width: '20px', height: '20px', borderRadius: '4px' }}
                  ></div>
                  <span className="ms-2">Occupied</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card border-primary">
            <div className="card-body">
              <h5 className="card-title">Booking Summary</h5>
              <div className="d-flex justify-content-between mb-2">
                <span>Selected Seats:</span>
                <strong>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</strong>
              </div>
              <div className="d-flex justify-content-between mb-2">
                <span>Price per Seat:</span>
                <strong>${movie.price.toFixed(2)}</strong>
              </div>
              <hr />
              <div className="d-flex justify-content-between mb-3">
                <span className="fs-5">Total:</span>
                <strong className="fs-5 text-primary">${totalPrice.toFixed(2)}</strong>
              </div>
              <div className="d-grid gap-2">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={handleConfirmBooking}
                  disabled={selectedSeats.length === 0}
                >
                  Confirm Booking
                </button>
                <Link to={`/movie/${id}`} className="btn btn-outline-secondary">
                  Back to Showtimes
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeatLayout;

