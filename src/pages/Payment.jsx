import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';


const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { createBooking } = useBookings();
  const { user } = useAuth();
  
  const [bookingData, setBookingData] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState('credit_card');
  const [cardDetails, setCardDetails] = useState({
    number: '',
    expiry: '',
    cvv: '',
    name: ''
  });
  const [loading, setLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  useEffect(() => {
    // Get booking data from location state
    const booking = location.state?.booking;
    const storedBooking = localStorage.getItem('pending_booking');
    
    if (booking) {
      setBookingData(booking);
    } else if (storedBooking) {
      setBookingData(JSON.parse(storedBooking));
    } else {
      // No booking data, redirect to dashboard
      navigate('/dashboard');
    }
  }, [location, navigate]);

  const handlePaymentSubmit = async (e) => {
    e.preventDefault();
    
    if (!bookingData || !user) {
      alert('Invalid booking data. Please try again.');
      navigate('/dashboard');
      return;
    }

    setLoading(true);

    // Simulate payment processing
    setTimeout(() => {
      // Create final booking object
      const finalBooking = {
        ...bookingData,
        bookingId: `BK-${Date.now()}`,
        status: 'confirmed',
        paymentStatus: 'paid',
        paymentMethod,
        paidAmount: bookingData.price + 10, // Add platform fee
        paymentDate: new Date().toISOString(),
        meetingLink: generateMeetingLink(),
        userId: user.id
      };

      // Save to bookings context
      createBooking(finalBooking);
      
      // Clear pending booking
      localStorage.removeItem('pending_booking');
      localStorage.removeItem('booking_skill');
      
      setPaymentSuccess(true);
      
      // Redirect to success page after 2 seconds
      setTimeout(() => {
        navigate('/payment-success', { 
          state: { booking: finalBooking } 
        });
      }, 2000);
      
    }, 2000);
  };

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

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.substring(0, 16);
    
    // Add spaces every 4 digits
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    
    setCardDetails({ ...cardDetails, number: value });
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.substring(0, 4);
    
    // Add slash after 2 digits
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2);
    }
    
    setCardDetails({ ...cardDetails, expiry: value });
  };

  if (!bookingData) {
    return (
      <div className="payment-loading">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
        </div>
        <p>Loading payment details...</p>
      </div>
    );
  }

  return (
    <div className="payment-page">
      <div className="container">
        <div className="payment-header">
          <h1>Complete Your Payment</h1>
          <p>Secure payment for your skill session</p>
        </div>
        
        <div className="payment-grid">
          {/* Left Column - Order Summary */}
          <div className="order-summary">
            <div className="summary-card">
              <h3>Order Summary</h3>
              
              <div className="summary-item">
                <div className="item-header">
                  <h4>{bookingData.skillTitle}</h4>
                  <span className="item-price">${bookingData.price}</span>
                </div>
                <p className="item-description">1-on-1 session with {bookingData.teacher?.name || 'Expert Mentor'}</p>
                
                <div className="item-details">
                  <div className="detail">
                    <i className="fas fa-calendar"></i>
                    <span>{bookingData.date ? formatDate(bookingData.date) : 'To be scheduled'}</span>
                  </div>
                  <div className="detail">
                    <i className="fas fa-clock"></i>
                    <span>{bookingData.time || 'Flexible timing'}</span>
                  </div>
                  <div className="detail">
                    <i className="fas fa-hourglass"></i>
                    <span>{bookingData.duration || 60} minutes</span>
                  </div>
                </div>
              </div>
              
              <div className="price-breakdown">
                <div className="price-row">
                  <span>Session Fee</span>
                  <span>${bookingData.price}</span>
                </div>
                <div className="price-row">
                  <span>Platform Fee</span>
                  <span>$10.00</span>
                </div>
                <div className="price-row tax">
                  <span>Tax</span>
                  <span>$2.50</span>
                </div>
                <div className="price-row total">
                  <span>Total Amount</span>
                  <span>${bookingData.price + 12.50}</span>
                </div>
              </div>
              
              <div className="secure-badge">
                <i className="fas fa-shield-alt"></i>
                <div>
                  <div className="secure-title">Secure Payment</div>
                  <div className="secure-desc">Your payment information is encrypted</div>
                </div>
              </div>
            </div>
            
            <div className="support-card">
              <h4><i className="fas fa-question-circle"></i> Need Help?</h4>
              <p>Contact our support team for any payment-related questions.</p>
              <div className="support-contacts">
                <a href="mailto:support@skillmater.com">
                  <i className="fas fa-envelope"></i>
                  support@skillmater.com
                </a>
                <a href="tel:+11234567890">
                  <i className="fas fa-phone"></i>
                  +1 (123) 456-7890
                </a>
              </div>
            </div>
          </div>
          
          {/* Right Column - Payment Form */}
          <div className="payment-form-container">
            {paymentSuccess ? (
              <div className="payment-success-card">
                <div className="success-icon">
                  <i className="fas fa-check-circle"></i>
                </div>
                <h2>Payment Successful!</h2>
                <p>Your booking has been confirmed. Redirecting to booking details...</p>
                <div className="loading-spinner">
                  <i className="fas fa-spinner fa-spin"></i>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePaymentSubmit} className="payment-form">
                <div className="payment-method-selector">
                  <h3>Select Payment Method</h3>
                  <div className="method-options">
                    <div 
                      className={`method-option ${paymentMethod === 'credit_card' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('credit_card')}
                    >
                      <div className="method-icon">
                        <i className="fas fa-credit-card"></i>
                      </div>
                      <div className="method-info">
                        <div className="method-name">Credit/Debit Card</div>
                        <div className="method-desc">Visa, Mastercard, American Express</div>
                      </div>
                    </div>
                    
                    <div 
                      className={`method-option ${paymentMethod === 'paypal' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('paypal')}
                    >
                      <div className="method-icon">
                        <i className="fab fa-paypal"></i>
                      </div>
                      <div className="method-info">
                        <div className="method-name">PayPal</div>
                        <div className="method-desc">Pay with your PayPal account</div>
                      </div>
                    </div>
                    
                    <div 
                      className={`method-option ${paymentMethod === 'bank_transfer' ? 'selected' : ''}`}
                      onClick={() => setPaymentMethod('bank_transfer')}
                    >
                      <div className="method-icon">
                        <i className="fas fa-university"></i>
                      </div>
                      <div className="method-info">
                        <div className="method-name">Bank Transfer</div>
                        <div className="method-desc">Direct bank transfer</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Credit Card Form */}
                {paymentMethod === 'credit_card' && (
                  <div className="card-form">
                    <h3>Card Details</h3>
                    
                    <div className="form-group">
                      <label htmlFor="cardNumber">Card Number</label>
                      <div className="input-with-icon">
                        <i className="far fa-credit-card"></i>
                        <input
                          type="text"
                          id="cardNumber"
                          value={cardDetails.number}
                          onChange={handleCardNumberChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label htmlFor="expiry">Expiry Date</label>
                        <div className="input-with-icon">
                          <i className="far fa-calendar"></i>
                          <input
                            type="text"
                            id="expiry"
                            value={cardDetails.expiry}
                            onChange={handleExpiryChange}
                            placeholder="MM/YY"
                            maxLength={5}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        <label htmlFor="cvv">CVV</label>
                        <div className="input-with-icon">
                          <i className="fas fa-lock"></i>
                          <input
                            type="text"
                            id="cvv"
                            value={cardDetails.cvv}
                            onChange={(e) => setCardDetails({ 
                              ...cardDetails, 
                              cvv: e.target.value.replace(/\D/g, '').substring(0, 4) 
                            })}
                            placeholder="123"
                            maxLength={4}
                            required
                          />
                        </div>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label htmlFor="cardName">Name on Card</label>
                      <input
                        type="text"
                        id="cardName"
                        value={cardDetails.name}
                        onChange={(e) => setCardDetails({ ...cardDetails, name: e.target.value })}
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    
                    <div className="card-logos">
                      <img src="https://img.icons8.com/color/48/000000/visa.png" alt="Visa" />
                      <img src="https://img.icons8.com/color/48/000000/mastercard.png" alt="Mastercard" />
                      <img src="https://img.icons8.com/color/48/000000/amex.png" alt="American Express" />
                    </div>
                  </div>
                )}
                
                {/* PayPal Form */}
                {paymentMethod === 'paypal' && (
                  <div className="paypal-form">
                    <div className="paypal-info">
                      <i className="fab fa-paypal"></i>
                      <h3>Pay with PayPal</h3>
                      <p>You will be redirected to PayPal to complete your payment securely.</p>
                    </div>
                  </div>
                )}
                
                {/* Bank Transfer Form */}
                {paymentMethod === 'bank_transfer' && (
                  <div className="bank-form">
                    <div className="bank-info">
                      <i className="fas fa-university"></i>
                      <h3>Bank Transfer Details</h3>
                      <div className="bank-details">
                        <div className="bank-detail">
                          <span>Bank Name:</span>
                          <span>SkillMater Bank</span>
                        </div>
                        <div className="bank-detail">
                          <span>Account Number:</span>
                          <span>1234567890</span>
                        </div>
                        <div className="bank-detail">
                          <span>Routing Number:</span>
                          <span>021000021</span>
                        </div>
                        <div className="bank-detail">
                          <span>SWIFT Code:</span>
                          <span>SKMBUS33</span>
                        </div>
                      </div>
                      <p className="bank-note">
                        Please include your booking ID in the transfer reference. 
                        Your booking will be confirmed once payment is received.
                      </p>
                    </div>
                  </div>
                )}
                
                <div className="terms-agreement">
                  <input
                    type="checkbox"
                    id="terms"
                    required
                  />
                  <label htmlFor="terms">
                    I agree to the{' '}
                    <a href="/terms" target="_blank" rel="noopener noreferrer">
                      Terms of Service
                    </a>
                    {' '}and{' '}
                    <a href="/privacy" target="_blank" rel="noopener noreferrer">
                      Privacy Policy
                    </a>
                  </label>
                </div>
                
                <button 
                  type="submit" 
                  className="btn btn-primary btn-xl"
                  disabled={loading}
                >
                  {loading ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      Processing Payment...
                    </>
                  ) : (
                    <>
                      <i className="fas fa-lock"></i>
                      Pay ${bookingData.price + 12.50}
                    </>
                  )}
                </button>
                
                <div className="payment-security">
                  <i className="fas fa-shield-alt"></i>
                  <div>
                    <div className="security-title">Protected by SSL Encryption</div>
                    <div className="security-desc">All transactions are secure and encrypted</div>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;