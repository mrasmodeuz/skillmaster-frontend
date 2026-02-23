import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';


const PaymentSuccess = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { createBooking } = useBookings();
  const { user } = useAuth();
  
  const [bookingDetails, setBookingDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [meetingLink, setMeetingLink] = useState('');

  useEffect(() => {
    // In a real app, you would get booking details from:
    // 1. URL query parameters (payment_id, booking_id, etc.)
    // 2. API call to verify payment
    // 3. Local storage/session storage
    
    // For demo purposes, we'll simulate getting booking data
    const simulatePaymentSuccess = () => {
      // Get booking data from location state or localStorage
      const storedBooking = localStorage.getItem('pending_booking');
      const storedSkill = localStorage.getItem('booking_skill');
      
      if (storedBooking && storedSkill && user) {
        const bookingData = JSON.parse(storedBooking);
        const skillData = JSON.parse(storedSkill);
        
        // Create final booking object
        const finalBooking = {
          ...bookingData,
          skillId: skillData.id,
          skillTitle: skillData.title,
          teacherName: skillData.teacher?.name || 'Expert Mentor',
          date: bookingData.date || new Date().toISOString().split('T')[0],
          time: bookingData.time || '10:00',
          duration: bookingData.duration || '60 minutes',
          price: skillData.price || 50,
          status: 'confirmed',
          paymentStatus: 'paid',
          userId: user.id,
          paymentMethod: bookingData.paymentMethod || 'credit_card',
          bookingId: `BK-${Date.now()}`,
          meetingLink: generateMeetingLink()
        };
        
        // Save to context/database
        createBooking(finalBooking);
        
        setBookingDetails(finalBooking);
        setMeetingLink(finalBooking.meetingLink);
        
        // Clear stored data
        localStorage.removeItem('pending_booking');
        localStorage.removeItem('booking_skill');
        
        // Save booking reference
        localStorage.setItem('last_booking', JSON.stringify(finalBooking));
      } else {
        // If no booking data, redirect to dashboard
        navigate('/dashboard');
      }
      
      setLoading(false);
    };

    setTimeout(simulatePaymentSuccess, 1500);
  }, [location, user, createBooking, navigate]);

  const generateMeetingLink = () => {
    const roomId = Math.random().toString(36).substring(2, 15);
    return `https://meet.skillmater.com/${roomId}`;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const copyMeetingLink = () => {
    navigator.clipboard.writeText(meetingLink)
      .then(() => {
        alert('Meeting link copied to clipboard!');
      })
      .catch(err => {
        console.error('Failed to copy link:', err);
      });
  };

  if (loading) {
    return (
      <div className="payment-success">
        <div className="container">
          <div className="success-card">
            <div className="loading-state">
              <div className="loading-spinner">
                <i className="fas fa-circle-notch fa-spin"></i>
              </div>
              <h2>Processing your payment...</h2>
              <p>Please wait while we confirm your booking</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="payment-success">
      <div className="container">
        <div className="success-card">
          {/* Success Icon */}
          <div className="success-icon">
            <i className="fas fa-check-circle"></i>
          </div>
          
          {/* Success Title */}
          <h1 className="success-title">Payment Successful!</h1>
          <p className="success-message">
            Your session has been booked successfully. You will receive a confirmation email shortly.
          </p>
          
          {/* Booking Details Card */}
          <div className="booking-summary">
            <h3 className="summary-title">
              <i className="fas fa-calendar-check"></i>
              Booking Summary
            </h3>
            
            <div className="summary-grid">
              <div className="summary-item">
                <span className="label">Booking ID:</span>
                <span className="value">{bookingDetails?.bookingId || 'BK-' + Date.now()}</span>
              </div>
              
              <div className="summary-item">
                <span className="label">Skill:</span>
                <span className="value">{bookingDetails?.skillTitle || 'Skill Session'}</span>
              </div>
              
              <div className="summary-item">
                <span className="label">Mentor:</span>
                <span className="value">{bookingDetails?.teacherName || 'Expert Mentor'}</span>
              </div>
              
              <div className="summary-item">
                <span className="label">Date & Time:</span>
                <span className="value">
                  {bookingDetails?.date ? formatDate(bookingDetails.date) : 'To be scheduled'} • {bookingDetails?.time || '10:00 AM'}
                </span>
              </div>
              
              <div className="summary-item">
                <span className="label">Duration:</span>
                <span className="value">{bookingDetails?.duration || '60 minutes'}</span>
              </div>
              
              <div className="summary-item">
                <span className="label">Amount Paid:</span>
                <span className="value price">${bookingDetails?.price || 50}</span>
              </div>
              
              <div className="summary-item">
                <span className="label">Payment Method:</span>
                <span className="value method">
                  <i className={`fas ${bookingDetails?.paymentMethod === 'paypal' ? 'fa-paypal' : 'fa-credit-card'}`}></i>
                  {bookingDetails?.paymentMethod === 'paypal' ? 'PayPal' : 
                   bookingDetails?.paymentMethod === 'bank_transfer' ? 'Bank Transfer' : 'Credit Card'}
                </span>
              </div>
              
              <div className="summary-item">
                <span className="label">Payment Status:</span>
                <span className="value status confirmed">
                  <i className="fas fa-check-circle"></i>
                  Confirmed
                </span>
              </div>
            </div>
          </div>
          
          {/* Meeting Details */}
          <div className="meeting-details">
            <div className="meeting-header">
              <h3>
                <i className="fas fa-video"></i>
                Meeting Details
              </h3>
              <button className="copy-link-btn" onClick={copyMeetingLink}>
                <i className="fas fa-copy"></i>
                Copy Link
              </button>
            </div>
            
            <div className="meeting-info">
              <p className="meeting-note">
                <i className="fas fa-info-circle"></i>
                The meeting link will be active 15 minutes before the scheduled time. 
                Make sure to have your camera and microphone ready!
              </p>
              
              <div className="meeting-link-container">
                <div className="meeting-link">
                  <i className="fas fa-link"></i>
                  <span className="link-text">{meetingLink}</span>
                </div>
              </div>
              
              <div className="meeting-prep">
                <h4>How to prepare:</h4>
                <ul className="prep-list">
                  <li>
                    <i className="fas fa-check"></i>
                    Test your internet connection
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    Install any required software
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    Have questions ready for your mentor
                  </li>
                  <li>
                    <i className="fas fa-check"></i>
                    Join 5 minutes early
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Next Steps */}
          <div className="next-steps">
            <h3>
              <i className="fas fa-forward"></i>
              What's Next?
            </h3>
            <div className="steps-grid">
              <div className="step-card">
                <div className="step-number">1</div>
                <div className="step-content">
                  <h4>Add to Calendar</h4>
                  <p>Save the session to your calendar to avoid missing it</p>
                </div>
              </div>
              
              <div className="step-card">
                <div className="step-number">2</div>
                <div className="step-content">
                  <h4>Prepare Questions</h4>
                  <p>Make a list of topics you want to cover during the session</p>
                </div>
              </div>
              
              <div className="step-card">
                <div className="step-number">3</div>
                <div className="step-content">
                  <h4>Join Session</h4>
                  <p>Click the meeting link 5 minutes before start time</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Action Buttons */}
          <div className="action-buttons">
            <Link to="/bookings" className="btn btn-primary btn-lg">
              <i className="fas fa-calendar-alt"></i>
              View All Bookings
            </Link>
            
            <Link to="/dashboard" className="btn btn-outline btn-lg">
              <i className="fas fa-search"></i>
              Browse More Skills
            </Link>
            
            <button className="btn btn-secondary btn-lg">
              <i className="fas fa-download"></i>
              Download Receipt
            </button>
          </div>
          
          {/* Help Section */}
          <div className="help-section">
            <div className="help-card">
              <div className="help-icon">
                <i className="fas fa-question-circle"></i>
              </div>
              <div className="help-content">
                <h4>Need help with your booking?</h4>
                <p>
                  Contact our support team at{' '}
                  <a href="mailto:support@skillmater.com" className="support-link">
                    support@skillmater.com
                  </a>
                  {' '}or call{' '}
                  <a href="tel:+11234567890" className="support-link">
                    +1 (123) 456-7890
                  </a>
                </p>
              </div>
            </div>
          </div>
          
          {/* Session Reminder */}
          <div className="reminder-card">
            <div className="reminder-icon">
              <i className="fas fa-bell"></i>
            </div>
            <div className="reminder-content">
              <h4>Session Reminder</h4>
              <p>
                You will receive reminder emails 24 hours and 1 hour before your session. 
                Please make sure to check your spam folder if you don't see them.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSuccess;