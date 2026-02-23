import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useSkills } from '../context/SkillContext';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';


const SessionBooking = () => {
  const { skillId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { getSkillById } = useSkills();
  const { createBooking } = useBookings();
  const { user } = useAuth();
  
  const [skill, setSkill] = useState(null);
  const [bookingData, setBookingData] = useState({
    date: '',
    time: '',
    duration: '60',
    notes: '',
    paymentMethod: 'credit_card',
    cardNumber: '',
    expiry: '',
    cvv: '',
    cardName: ''
  });
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState('');
  const [availableDates, setAvailableDates] = useState([]);
  const [availableTimes, setAvailableTimes] = useState([]);

  useEffect(() => {
    const loadSkill = async () => {
      try {
        const foundSkill = getSkillById(parseInt(skillId));
        if (foundSkill) {
          setSkill(foundSkill);
          
          const dates = generateDates();
          setAvailableDates(dates);
          
          if (dates.length > 0) {
            setBookingData(prev => ({
              ...prev,
              date: dates[0].value
            }));
          }
          
          const times = generateTimeSlots();
          setAvailableTimes(times);
        }
      } catch (err) {
        console.error('Failed to load skill:', err);
        setError('Failed to load skill details');
      } finally {
        setLoading(false);
      }
    };

    loadSkill();
  }, [skillId, getSkillById]);

  const generateDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 1; i <= 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      
      dates.push({
        value: date.toISOString().split('T')[0],
        label: date.toLocaleDateString('en-US', { 
          weekday: 'short', 
          month: 'short', 
          day: 'numeric' 
        }),
        fullLabel: date.toLocaleDateString('en-US', {
          weekday: 'long',
          month: 'long',
          day: 'numeric',
          year: 'numeric'
        })
      });
    }
    
    return dates;
  };

  const generateTimeSlots = () => {
    const slots = [];
    for (let hour = 9; hour <= 20; hour++) {
      slots.push({
        value: `${hour.toString().padStart(2, '0')}:00`,
        label: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`
      });
      if (hour < 20) {
        slots.push({
          value: `${hour.toString().padStart(2, '0')}:30`,
          label: `${hour > 12 ? hour - 12 : hour}:30 ${hour >= 12 ? 'PM' : 'AM'}`
        });
      }
    }
    return slots;
  };

  const handleCardNumberChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.substring(0, 16);
    value = value.replace(/(\d{4})(?=\d)/g, '$1 ');
    setBookingData({ ...bookingData, cardNumber: value });
  };

  const handleExpiryChange = (e) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.substring(0, 4);
    if (value.length > 2) {
      value = value.substring(0, 2) + '/' + value.substring(2);
    }
    setBookingData({ ...bookingData, expiry: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!user) {
      alert('Please login to book a session');
      navigate('/login', { state: { from: location.pathname } });
      return;
    }

    if (!bookingData.date || !bookingData.time) {
      setError('Please select a date and time for your session');
      return;
    }

    if (!skill) {
      setError('Skill information not available');
      return;
    }

    // Validate card details if credit card is selected
    if (bookingData.paymentMethod === 'credit_card') {
      if (!bookingData.cardNumber || bookingData.cardNumber.replace(/\s/g, '').length !== 16) {
        setError('Please enter a valid 16-digit card number');
        return;
      }
      if (!bookingData.expiry || bookingData.expiry.length !== 5) {
        setError('Please enter a valid expiry date (MM/YY)');
        return;
      }
      if (!bookingData.cvv || bookingData.cvv.length < 3) {
        setError('Please enter a valid CVV');
        return;
      }
      if (!bookingData.cardName) {
        setError('Please enter name on card');
        return;
      }
    }

    setProcessing(true);

    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Create booking object
      const bookingPayload = {
        skillId: skill.id,
        date: bookingData.date,
        time: bookingData.time,
        duration: parseInt(bookingData.duration),
        notes: bookingData.notes,
        paymentMethod: bookingData.paymentMethod,
        price: skill.price,
        total: skill.price + 12.50
      };

      // Create booking (simulate API call)
      const result = await createBooking(bookingPayload);
      
      if (result.success) {
        // Generate meeting link
        const roomId = Math.random().toString(36).substring(2, 15);
        const meetingLink = `https://meet.skillmater.com/${roomId}`;
        
        const finalBooking = {
          ...result.booking,
          skillTitle: skill.title,
          teacherName: skill.teacher.name,
          meetingLink,
          status: 'confirmed',
          paymentStatus: 'paid'
        };
        
        // Save to localStorage for success page
        localStorage.setItem('last_booking', JSON.stringify(finalBooking));
        
        // Navigate to success page
        navigate('/payment-success', { 
          state: { 
            booking: finalBooking,
            skill: skill
          }
        });
      } else {
        setError(result.error || 'Failed to create booking');
      }
    } catch (err) {
      console.error('Booking error:', err);
      setError('Payment processing failed. Please try again.');
    } finally {
      setProcessing(false);
    }
  };

  if (loading) {
    return (
      <div className="session-booking">
        <div className="container">
          <div className="loading">
            <i className="fas fa-spinner fa-spin"></i>
            <p>Loading skill details...</p>
          </div>
        </div>
      </div>
    );
  }

  if (!skill) {
    return (
      <div className="session-booking">
        <div className="container">
          <div className="error-state">
            <i className="fas fa-exclamation-triangle"></i>
            <h3>Skill not found</h3>
            <p>The skill you're looking for doesn't exist.</p>
            <button onClick={() => navigate('/')} className="btn btn-primary">
              Browse Skills
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalPrice = skill.price + 12.50;

  return (
    <div className="session-booking">
      <div className="container">
        <div className="booking-header">
          <h1>Book Session: {skill.title}</h1>
          <p>with {skill.teacher.name} • ${skill.price}/session</p>
        </div>
        
        {error && (
          <div className="error-alert">
            <i className="fas fa-exclamation-circle"></i>
            <span>{error}</span>
          </div>
        )}
        
        <div className="booking-grid">
          {/* Left Column - Skill Info */}
          <div className="skill-info">
            <div className="info-card">
              <div className="mentor-details">
                <div className="avatar">
                  {skill.teacher.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h3>{skill.teacher.name}</h3>
                  <p className="role">
                    <i className="fas fa-star"></i> {skill.rating} ({skill.reviews} reviews)
                  </p>
                </div>
              </div>
              
              <div className="skill-details">
                <h4>Session Details</h4>
                <ul className="details-list">
                  <li>
                    <i className="fas fa-clock"></i>
                    <span>Duration: {skill.duration}</span>
                  </li>
                  <li>
                    <i className="fas fa-dollar-sign"></i>
                    <span>Price: ${skill.price}</span>
                  </li>
                  <li>
                    <i className="fas fa-graduation-cap"></i>
                    <span>Level: {skill.level}</span>
                  </li>
                  <li>
                    <i className="fas fa-calendar-check"></i>
                    <span>Available Slots: {skill.availableSlots?.length || 'Flexible'}</span>
                  </li>
                </ul>
              </div>
              
              <div className="description-section">
                <h4>What You'll Learn</h4>
                <p>{skill.description}</p>
              </div>
            </div>
            
            <div className="requirements-card">
              <h4><i className="fas fa-tools"></i> Requirements</h4>
              <ul>
                <li>Stable internet connection</li>
                <li>Webcam and microphone</li>
                <li>Zoom/Google Meet installed</li>
                <li>Notebook for taking notes</li>
              </ul>
            </div>
          </div>
          
          {/* Right Column - Booking Form */}
          <div className="booking-form-container">
            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-section">
                <h3>Select Date & Time</h3>
                
                <div className="form-group">
                  <label htmlFor="date">Date</label>
                  <select
                    id="date"
                    value={bookingData.date}
                    onChange={(e) => setBookingData({ ...bookingData, date: e.target.value, time: '' })}
                    required
                  >
                    <option value="">Select a date</option>
                    {availableDates.map(date => (
                      <option key={date.value} value={date.value}>
                        {date.label}
                      </option>
                    ))}
                  </select>
                  {bookingData.date && (
                    <p className="selected-date">
                      Selected: {availableDates.find(d => d.value === bookingData.date)?.fullLabel}
                    </p>
                  )}
                </div>
                
                <div className="form-group">
                  <label htmlFor="time">Time Slot</label>
                  <select
                    id="time"
                    value={bookingData.time}
                    onChange={(e) => setBookingData({ ...bookingData, time: e.target.value })}
                    required
                    disabled={!bookingData.date}
                  >
                    <option value="">Select a time</option>
                    {availableTimes.map(time => (
                      <option key={time.value} value={time.value}>
                        {time.label}
                      </option>
                    ))}
                  </select>
                </div>
                
                <div className="form-group">
                  <label htmlFor="duration">Duration</label>
                  <select
                    id="duration"
                    value={bookingData.duration}
                    onChange={(e) => setBookingData({ ...bookingData, duration: e.target.value })}
                  >
                    <option value="30">30 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                    <option value="120">120 minutes</option>
                  </select>
                </div>
              </div>
              
              <div className="form-section">
                <h3>Payment Method</h3>
                <div className="payment-methods">
                  <div 
                    className={`payment-method ${bookingData.paymentMethod === 'credit_card' ? 'selected' : ''}`}
                    onClick={() => setBookingData({ ...bookingData, paymentMethod: 'credit_card' })}
                  >
                    <i className="fas fa-credit-card"></i>
                    <span>Credit Card</span>
                  </div>
                  <div 
                    className={`payment-method ${bookingData.paymentMethod === 'paypal' ? 'selected' : ''}`}
                    onClick={() => setBookingData({ ...bookingData, paymentMethod: 'paypal' })}
                  >
                    <i className="fab fa-paypal"></i>
                    <span>PayPal</span>
                  </div>
                  <div 
                    className={`payment-method ${bookingData.paymentMethod === 'bank_transfer' ? 'selected' : ''}`}
                    onClick={() => setBookingData({ ...bookingData, paymentMethod: 'bank_transfer' })}
                  >
                    <i className="fas fa-university"></i>
                    <span>Bank Transfer</span>
                  </div>
                </div>
                
                {/* Credit Card Form */}
                {bookingData.paymentMethod === 'credit_card' && (
                  <div className="card-form">
                    <div className="form-group">
                      <label>Card Number</label>
                      <div className="input-with-icon">
                        <i className="far fa-credit-card"></i>
                        <input
                          type="text"
                          value={bookingData.cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="1234 5678 9012 3456"
                          maxLength={19}
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="form-row">
                      <div className="form-group">
                        <label>Expiry Date</label>
                        <div className="input-with-icon">
                          <i className="far fa-calendar"></i>
                          <input
                            type="text"
                            value={bookingData.expiry}
                            onChange={handleExpiryChange}
                            placeholder="MM/YY"
                            maxLength={5}
                            required
                          />
                        </div>
                      </div>
                      
                      <div className="form-group">
                        <label>CVV</label>
                        <div className="input-with-icon">
                          <i className="fas fa-lock"></i>
                          <input
                            type="text"
                            value={bookingData.cvv}
                            onChange={(e) => setBookingData({ 
                              ...bookingData, 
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
                      <label>Name on Card</label>
                      <input
                        type="text"
                        value={bookingData.cardName}
                        onChange={(e) => setBookingData({ ...bookingData, cardName: e.target.value })}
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
              </div>
              
              <div className="form-section">
                <h3>Additional Notes (Optional)</h3>
                <textarea
                  value={bookingData.notes}
                  onChange={(e) => setBookingData({ ...bookingData, notes: e.target.value })}
                  placeholder="Any specific topics you want to focus on? Any special requirements?"
                  rows="3"
                />
              </div>
              
              <div className="price-summary">
                <div className="price-row">
                  <span>Session Price</span>
                  <span>${skill.price}</span>
                </div>
                <div className="price-row">
                  <span>Platform Fee</span>
                  <span>$10.00</span>
                </div>
                <div className="price-row">
                  <span>Tax</span>
                  <span>$2.50</span>
                </div>
                <div className="price-row total">
                  <span>Total Amount</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary btn-lg"
                disabled={processing || !bookingData.date || !bookingData.time}
              >
                {processing ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Processing Payment...
                  </>
                ) : (
                  <>
                    <i className="fas fa-lock"></i>
                    Confirm & Book Session - ${totalPrice.toFixed(2)}
                  </>
                )}
              </button>
              
              <div className="test-card-notice">
                <i className="fas fa-info-circle"></i>
                <span>Test card: 4242 4242 4242 4242 | Any future date | Any 3 digits</span>
              </div>
              
              <p className="secure-payment">
                <i className="fas fa-shield-alt"></i>
                Your payment is secure and encrypted
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SessionBooking;