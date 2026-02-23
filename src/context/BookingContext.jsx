// src/context/BookingContext.jsx
import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { bookingsAPI } from '../api';

const BookingContext = createContext();

export const useBookings = () => {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
};

export const BookingProvider = ({ children }) => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const { user } = useAuth();

  // Load bookings on mount
  useEffect(() => {
    if (user) {
      loadBookings();
    } else {
      setBookings([]);
      setLoading(false);
    }
  }, [user]);

  const loadBookings = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await bookingsAPI.getBookings();
      
      if (response.success) {
        setBookings(response.bookings || []);
      } else {
        throw new Error(response.message || 'Failed to load bookings');
      }
    } catch (err) {
      setError(err.message || 'Failed to load bookings. Please try again.');
      console.error('Failed to load bookings:', err);
    } finally {
      setLoading(false);
    }
  };

  const createBooking = async (bookingData) => {
    try {
      setLoading(true);
      setError(null);
      setSuccess(null);
      
      const response = await bookingsAPI.createBooking(bookingData);
      
      if (response.success) {
        setBookings(prev => [...prev, response.booking]);
        setSuccess('Booking created successfully!');
        return { 
          success: true, 
          booking: response.booking,
          message: 'Booking created successfully!' 
        };
      } else {
        throw new Error(response.message || 'Failed to create booking');
      }
    } catch (err) {
      const errorMessage = err.message || 'Failed to create booking. Please try again.';
      setError(errorMessage);
      return { 
        success: false, 
        error: errorMessage 
      };
    } finally {
      setLoading(false);
    }
  };

  const cancelBooking = async (bookingId) => {
    try {
      setError(null);
      setSuccess(null);
      
      // First update locally for immediate feedback
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId 
          ? { ...booking, status: 'cancelling' }
          : booking
      ));
      
      // Then make API call
      const response = await bookingsAPI.cancelBooking(bookingId);
      
      if (response.success) {
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'cancelled', ...response.booking }
            : booking
        ));
        setSuccess('Booking cancelled successfully!');
        return { success: true, message: 'Booking cancelled successfully!' };
      } else {
        throw new Error(response.message || 'Failed to cancel booking');
      }
    } catch (err) {
      // Revert local change on error
      setBookings(prev => prev.map(booking => 
        booking.id === bookingId && booking.status === 'cancelling'
          ? { ...booking, status: booking.prevStatus || 'confirmed' }
          : booking
      ));
      
      const errorMessage = err.message || 'Failed to cancel booking. Please try again.';
      setError(errorMessage);
      return { success: false, error: errorMessage };
    }
  };

  const updateBookingStatus = (bookingId, status) => {
    setBookings(prev => prev.map(booking => 
      booking.id === bookingId ? { ...booking, status } : booking
    ));
  };

  // Helper functions
  const getUserBookings = () => {
    return bookings;
  };

  const getUpcomingBookings = () => {
    const today = new Date().toISOString().split('T')[0];
    return bookings.filter(booking => 
      (booking.status === 'confirmed' || booking.status === 'upcoming') &&
      new Date(booking.date) >= new Date(today)
    );
  };

  const getPastBookings = () => {
    const today = new Date().toISOString().split('T')[0];
    return bookings.filter(booking => 
      (booking.status === 'completed' || booking.status === 'cancelled') ||
      new Date(booking.date) < new Date(today)
    );
  };

  const getBookingById = (id) => {
    return bookings.find(booking => booking.id === id);
  };

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const value = {
    bookings,
    loading,
    error,
    success,
    createBooking,
    cancelBooking,
    updateBookingStatus,
    getUserBookings,
    getUpcomingBookings,
    getPastBookings,
    getBookingById,
    loadBookings,
    clearError: () => setError(null),
    clearSuccess: () => setSuccess(null),
    clearMessages,
  };

  return (
    <BookingContext.Provider value={value}>
      {children}
    </BookingContext.Provider>
  );
};