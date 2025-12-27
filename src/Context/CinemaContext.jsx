import React, { createContext, useContext, useState, useEffect } from 'react';

const CinemaContext = createContext();

export const useCinema = () => {
  const context = useContext(CinemaContext);
  if (!context) {
    throw new Error('useCinema must be used within CinemaProvider');
  }
  return context;
};

export const CinemaProvider = ({ children }) => {
  const [movies, setMovies] = useState([
    {
      id: 1,
      title: "Avengers: Endgame",
      genre: "Action, Adventure, Drama",
      duration: "181 min",
      rating: 8.4,
      description: "After the devastating events of Avengers: Infinity War, the universe is in ruins. With the help of remaining allies, the Avengers assemble once more in order to reverse Thanos' actions and restore balance to the universe.",
      image: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=500",
      showtimes: [
        { id: 1, time: "10:00 AM", date: "2024-01-15" },
        { id: 2, time: "2:00 PM", date: "2024-01-15" },
        { id: 3, time: "6:00 PM", date: "2024-01-15" },
        { id: 4, time: "9:30 PM", date: "2024-01-15" }
      ],
      price: 12.99
    },
    {
      id: 2,
      title: "The Dark Knight",
      genre: "Action, Crime, Drama",
      duration: "152 min",
      rating: 9.0,
      description: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
      image: "https://images.unsplash.com/photo-1578632767115-351597cf2477?w=500",
      showtimes: [
        { id: 5, time: "11:00 AM", date: "2024-01-15" },
        { id: 6, time: "3:00 PM", date: "2024-01-15" },
        { id: 7, time: "7:00 PM", date: "2024-01-15" },
        { id: 8, time: "10:00 PM", date: "2024-01-15" }
      ],
      price: 13.99
    },
    {
      id: 3,
      title: "Inception",
      genre: "Action, Sci-Fi, Thriller",
      duration: "148 min",
      rating: 8.8,
      description: "A skilled thief is given a chance at redemption if he can pull off an impossible task: Inception, the implantation of another person's idea into a target's subconscious.",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
      showtimes: [
        { id: 9, time: "10:30 AM", date: "2024-01-15" },
        { id: 10, time: "2:30 PM", date: "2024-01-15" },
        { id: 11, time: "6:30 PM", date: "2024-01-15" },
        { id: 12, time: "9:00 PM", date: "2024-01-15" }
      ],
      price: 14.99
    },
    {
      id: 4,
      title: "Interstellar",
      genre: "Adventure, Drama, Sci-Fi",
      duration: "169 min",
      rating: 8.6,
      description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
      image: "https://images.unsplash.com/photo-1534447677768-be436bb09401?w=500",
      showtimes: [
        { id: 13, time: "12:00 PM", date: "2024-01-15" },
        { id: 14, time: "4:00 PM", date: "2024-01-15" },
        { id: 15, time: "8:00 PM", date: "2024-01-15" }
      ],
      price: 15.99
    },
    {
      id: 5,
      title: "The Matrix",
      genre: "Action, Sci-Fi",
      duration: "136 min",
      rating: 8.7,
      description: "A computer hacker learns about the true nature of reality and his role in the war against its controllers.",
      image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=500",
      showtimes: [
        { id: 16, time: "11:30 AM", date: "2024-01-15" },
        { id: 17, time: "3:30 PM", date: "2024-01-15" },
        { id: 18, time: "7:30 PM", date: "2024-01-15" },
        { id: 19, time: "10:30 PM", date: "2024-01-15" }
      ],
      price: 12.99
    },
    {
      id: 6,
      title: "Pulp Fiction",
      genre: "Crime, Drama",
      duration: "154 min",
      rating: 8.9,
      description: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
      image: "https://images.unsplash.com/photo-1534809027769-b00d750a6bac?w=500",
      showtimes: [
        { id: 20, time: "1:00 PM", date: "2024-01-15" },
        { id: 21, time: "5:00 PM", date: "2024-01-15" },
        { id: 22, time: "9:00 PM", date: "2024-01-15" }
      ],
      price: 13.99
    }
  ]);

  const [favorites, setFavorites] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [selectedShowtime, setSelectedShowtime] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);

  useEffect(() => {
    const savedFavorites = localStorage.getItem('cinemaFavorites');
    const savedBookings = localStorage.getItem('cinemaBookings');
    if (savedFavorites) setFavorites(JSON.parse(savedFavorites));
    if (savedBookings) setBookings(JSON.parse(savedBookings));
  }, []);

  useEffect(() => {
    localStorage.setItem('cinemaFavorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('cinemaBookings', JSON.stringify(bookings));
  }, [bookings]);

  const addToFavorites = (movie) => {
    if (!favorites.find(fav => fav.id === movie.id)) {
      setFavorites([...favorites, movie]);
    }
  };

  const removeFromFavorites = (movieId) => {
    setFavorites(favorites.filter(fav => fav.id !== movieId));
  };

  const isFavorite = (movieId) => {
    return favorites.some(fav => fav.id === movieId);
  };

  const addBooking = (booking) => {
    const newBooking = {
      id: Date.now(),
      ...booking,
      bookingDate: new Date().toISOString()
    };
    setBookings([...bookings, newBooking]);
  };

  const value = {
    movies,
    favorites,
    bookings,
    selectedShowtime,
    selectedSeats,
    setSelectedShowtime,
    setSelectedSeats,
    addToFavorites,
    removeFromFavorites,
    isFavorite,
    addBooking
  };

  return (
    <CinemaContext.Provider value={value}>
      {children}
    </CinemaContext.Provider>
  );
};

