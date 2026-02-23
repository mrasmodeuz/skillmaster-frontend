import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../context/BookingContext';
import { useAuth } from '../context/AuthContext';
import { useSkills } from '../context/SkillContext';


const Bookings = () => {
  const { bookings, cancelBooking, updateBookingStatus, getUserBookings } = useBookings();
  const { user } = useAuth();
  const { getSkillById } = useSkills();
  
  const [activeTab, setActiveTab] = useState('upcoming');
  const [userBookings, setUserBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  // Load user's bookings
  useEffect(() => {
    if (user?.id) {
      const userSpecificBookings = getUserBookings(user.id);
      setUserBookings(userSpecificBookings);
      setLoading(false);
    }
  }, [user, bookings, getUserBookings]);

  // Filter bookings based on active tab
  const filteredBookings = userBookings.filter(booking => {
    // Filter by status
    if (activeTab === 'upcoming') {
      if (booking.status === 'cancelled' || booking.status === 'completed') return false;
    } else if (activeTab === 'past') {
      if (booking.status !== 'cancelled' && booking.status !== 'completed') return false;
    }
    
    // Filter by additional filter
    if (filter !== 'all' && booking.status !== filter) return false;
    
    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      return (
        booking.skillTitle?.toLowerCase().includes(query) ||
        booking.teacherName?.toLowerCase().includes(query) ||
        booking.bookingId?.toLowerCase().includes(query)
      );
    }
    
    return true;
  });

  // Group bookings by date
  const groupedBookings = filteredBookings.reduce((groups, booking) => {
    const date = booking.date || 'Unscheduled';
    if (!groups[date]) {
      groups[date] = [];
    }
    groups[date].push(booking);
    return groups;
  }, {});

  // Sort dates
  const sortedDates = Object.keys(groupedBookings).sort((a, b) => {
    if (a === 'Unscheduled') return 1;
    if (b === 'Unscheduled') return -1;
    return new Date(a) - new Date(b);
  });

  const handleCancelBooking = (bookingId) => {
    if (window.confirm('Are you sure you want to cancel this booking? You may be charged a cancellation fee.')) {
      cancelBooking(bookingId);
    }
  };

  const handleReschedule = (booking) => {
    if (window.confirm('Reschedule this session?')) {
      // In a real app, this would open a rescheduling modal
      alert('Rescheduling feature coming soon!');
    }
  };

  const handleJoinSession = (booking) => {
    if (booking.meetingLink) {
      window.open(booking.meetingLink, '_blank');
    } else {
      alert('Meeting link will be available 1 hour before the session.');
    }
  };

  const handleLeaveReview = (bookingId) => {
    // In a real app, this would open a review modal
    const review = prompt('Please leave your review (1-5 stars) and comments:');
    if (review) {
      alert('Thank you for your review!');
    }
  };

  const handleCompleteSession = (bookingId) => {
    if (window.confirm('Mark this session as completed?')) {
      updateBookingStatus(bookingId, 'completed');
    }
  };

  // Calculate statistics
  const totalBookings = userBookings.length;
  const upcomingCount = userBookings.filter(b => 
    b.status === 'confirmed' || b.status === 'pending'
  ).length;
  const completedCount = userBookings.filter(b => 
    b.status === 'completed'
  ).length;
  const cancelledCount = userBookings.filter(b => 
    b.status === 'cancelled'
  ).length;

  // Get booking status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'confirmed': return '#10b981';
      case 'pending': return '#f59e0b';
      case 'cancelled': return '#ef4444';
      case 'completed': return '#3b82f6';
      default: return '#64748b';
    }
  };

  // Get status icon
  const getStatusIcon = (status) => {
    switch (status) {
      case 'confirmed': return 'fa-check-circle';
      case 'pending': return 'fa-clock';
      case 'cancelled': return 'fa-times-circle';
      case 'completed': return 'fa-flag-checkered';
      default: return 'fa-question-circle';
    }
  };

  // Format date for display
  const formatDate = (dateString) => {
    if (!dateString || dateString === 'Unscheduled') return 'Unscheduled';
    
    const date = new Date(dateString);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (date.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return date.toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      });
    }
  };

  if (loading) {
    return (
      <div className="bookings-loading">
        <div className="loading-spinner">
          <i className="fas fa-spinner fa-spin"></i>
        </div>
        <p>Loading your bookings...</p>
      </div>
    );
  }

  return (
    <div className="bookings-page">
      <div className="container">
        {/* Page Header */}
        <div className="page-header">
          <h1>My Bookings</h1>
          <p>Manage your scheduled sessions and view past bookings</p>
          
          {/* Stats Overview */}
          <div className="booking-stats">
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-calendar-alt"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">{totalBookings}</div>
                <div className="stat-label">Total Bookings</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-clock"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">{upcomingCount}</div>
                <div className="stat-label">Upcoming</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-check-circle"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">{completedCount}</div>
                <div className="stat-label">Completed</div>
              </div>
            </div>
            
            <div className="stat-card">
              <div className="stat-icon">
                <i className="fas fa-times-circle"></i>
              </div>
              <div className="stat-content">
                <div className="stat-number">{cancelledCount}</div>
                <div className="stat-label">Cancelled</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bookings-main">
          {/* Filters and Tabs */}
          <div className="bookings-header">
            <div className="tabs-container">
              <button 
                className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
                onClick={() => setActiveTab('upcoming')}
              >
                <i className="fas fa-calendar-alt"></i>
                Upcoming ({upcomingCount})
              </button>
              
              <button 
                className={`tab ${activeTab === 'past' ? 'active' : ''}`}
                onClick={() => setActiveTab('past')}
              >
                <i className="fas fa-history"></i>
                Past ({completedCount + cancelledCount})
              </button>
              
              <button 
                className={`tab ${activeTab === 'all' ? 'active' : ''}`}
                onClick={() => setActiveTab('all')}
              >
                <i className="fas fa-list"></i>
                All ({totalBookings})
              </button>
            </div>
            
            <div className="filters-container">
              <div className="search-box">
                <i className="fas fa-search"></i>
                <input
                  type="text"
                  placeholder="Search bookings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button 
                    className="clear-search"
                    onClick={() => setSearchQuery('')}
                  >
                    <i className="fas fa-times"></i>
                  </button>
                )}
              </div>
              
              <select 
                className="filter-select"
                value={filter}
                onChange={(e) => setFilter(e.target.value)}
              >
                <option value="all">All Status</option>
                <option value="confirmed">Confirmed</option>
                <option value="pending">Pending</option>
                <option value="completed">Completed</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </div>
          </div>

          {/* Bookings List */}
          <div className="bookings-list">
            {filteredBookings.length === 0 ? (
              <div className="empty-state">
                <div className="empty-icon">
                  <i className="fas fa-calendar-times"></i>
                </div>
                <h3>No bookings found</h3>
                <p>
                  {searchQuery 
                    ? 'No bookings match your search criteria.'
                    : activeTab === 'upcoming'
                      ? 'You don\'t have any upcoming sessions. Start exploring skills!'
                      : 'Your past sessions will appear here.'
                  }
                </p>
                {activeTab === 'upcoming' && !searchQuery && (
                  <Link to="/dashboard" className="btn btn-primary">
                    <i className="fas fa-search"></i>
                    Browse Skills
                  </Link>
                )}
                {searchQuery && (
                  <button 
                    className="btn btn-outline"
                    onClick={() => setSearchQuery('')}
                  >
                    Clear Search
                  </button>
                )}
              </div>
            ) : (
              sortedDates.map(date => (
                <div key={date} className="date-group">
                  <div className="date-header">
                    <h3>{formatDate(date)}</h3>
                    <span className="date-count">{groupedBookings[date].length} sessions</span>
                  </div>
                  
                  <div className="bookings-grid">
                    {groupedBookings[date].map(booking => {
                      const skill = getSkillById(booking.skillId);
                      
                      return (
                        <div key={booking.id} className="booking-card">
                          {/* Booking Header */}
                          <div className="booking-header">
                            <div className="booking-info">
                              <div className="booking-id">Booking #{booking.bookingId || booking.id}</div>
                              <div 
                                className="booking-status"
                                style={{ color: getStatusColor(booking.status) }}
                              >
                                <i className={`fas ${getStatusIcon(booking.status)}`}></i>
                                <span>{booking.status?.charAt(0).toUpperCase() + booking.status?.slice(1)}</span>
                              </div>
                            </div>
                            
                            <div className="booking-price">${booking.price || 50}</div>
                          </div>

                          {/* Booking Content */}
                          <div className="booking-content">
                            <h4 className="skill-title">
                              <Link to={`/skill/${booking.skillId}`}>
                                {booking.skillTitle || skill?.title || 'Skill Session'}
                              </Link>
                            </h4>
                            
                            <div className="booking-details">
                              <div className="detail-row">
                                <div className="detail-item">
                                  <i className="fas fa-user"></i>
                                  <span>{booking.teacherName || skill?.teacher?.name || 'Expert Mentor'}</span>
                                </div>
                                
                                <div className="detail-item">
                                  <i className="fas fa-clock"></i>
                                  <span>{booking.time || '10:00 AM'}</span>
                                </div>
                              </div>
                              
                              <div className="detail-row">
                                <div className="detail-item">
                                  <i className="fas fa-hourglass"></i>
                                  <span>{booking.duration || '60 minutes'}</span>
                                </div>
                                
                                <div className="detail-item">
                                  <i className="fas fa-calendar"></i>
                                  <span>{booking.date || 'Unscheduled'}</span>
                                </div>
                              </div>
                              
                              {booking.meetingLink && (
                                <div className="detail-row">
                                  <div className="detail-item">
                                    <i className="fas fa-video"></i>
                                    <a 
                                      href={booking.meetingLink} 
                                      target="_blank" 
                                      rel="noopener noreferrer"
                                      className="meeting-link"
                                    >
                                      Join Meeting
                                    </a>
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>

                          {/* Booking Actions */}
                          <div className="booking-actions">
                            {booking.status === 'confirmed' && (
                              <>
                                <button 
                                  className="btn btn-primary"
                                  onClick={() => handleJoinSession(booking)}
                                >
                                  <i className="fas fa-video"></i>
                                  Join Session
                                </button>
                                
                                <button 
                                  className="btn btn-outline"
                                  onClick={() => handleReschedule(booking)}
                                >
                                  <i className="fas fa-calendar-plus"></i>
                                  Reschedule
                                </button>
                                
                                <button 
                                  className="btn btn-outline btn-danger"
                                  onClick={() => handleCancelBooking(booking.id)}
                                >
                                  <i className="fas fa-times"></i>
                                  Cancel
                                </button>
                              </>
                            )}
                            
                            {booking.status === 'pending' && (
                              <>
                                <button 
                                  className="btn btn-primary"
                                  onClick={() => updateBookingStatus(booking.id, 'confirmed')}
                                >
                                  <i className="fas fa-check"></i>
                                  Confirm
                                </button>
                                
                                <button 
                                  className="btn btn-outline btn-danger"
                                  onClick={() => handleCancelBooking(booking.id)}
                                >
                                  <i className="fas fa-times"></i>
                                  Cancel
                                </button>
                              </>
                            )}
                            
                            {booking.status === 'completed' && (
                              <>
                                <button 
                                  className="btn btn-primary"
                                  onClick={() => handleLeaveReview(booking.id)}
                                >
                                  <i className="fas fa-star"></i>
                                  Leave Review
                                </button>
                                
                                <Link to={`/skill/${booking.skillId}`} className="btn btn-outline">
                                  <i className="fas fa-book"></i>
                                  View Skill
                                </Link>
                                
                                <button 
                                  className="btn btn-outline"
                                  onClick={() => handleCompleteSession(booking.id)}
                                >
                                  <i className="fas fa-redo"></i>
                                  Book Again
                                </button>
                              </>
                            )}
                            
                            {booking.status === 'cancelled' && (
                              <>
                                <Link to="/dashboard" className="btn btn-primary">
                                  <i className="fas fa-search"></i>
                                  Find Similar
                                </Link>
                                
                                <button 
                                  className="btn btn-outline"
                                  onClick={() => updateBookingStatus(booking.id, 'pending')}
                                >
                                  <i className="fas fa-redo"></i>
                                  Rebook
                                </button>
                              </>
                            )}
                          </div>
                          
                          {/* Booking Footer */}
                          {(booking.paymentMethod || booking.paymentStatus) && (
                            <div className="booking-footer">
                              <div className="payment-info">
                                {booking.paymentMethod && (
                                  <span className="payment-method">
                                    <i className={`fas ${
                                      booking.paymentMethod === 'paypal' ? 'fa-paypal' : 
                                      booking.paymentMethod === 'credit_card' ? 'fa-credit-card' : 
                                      'fa-university'
                                    }`}></i>
                                    {booking.paymentMethod}
                                  </span>
                                )}
                                
                                {booking.paymentStatus && (
                                  <span className={`payment-status ${booking.paymentStatus}`}>
                                    <i className={`fas ${
                                      booking.paymentStatus === 'paid' ? 'fa-check-circle' : 
                                      booking.paymentStatus === 'pending' ? 'fa-clock' : 
                                      'fa-exclamation-circle'
                                    }`}></i>
                                    {booking.paymentStatus}
                                  </span>
                                )}
                              </div>
                              
                              {booking.notes && (
                                <div className="booking-notes">
                                  <i className="fas fa-sticky-note"></i>
                                  <span>{booking.notes}</span>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Quick Actions Sidebar */}
        <div className="bookings-sidebar">
          <div className="sidebar-section">
            <h3>Quick Actions</h3>
            <div className="action-buttons">
              <Link to="/dashboard" className="btn btn-primary">
                <i className="fas fa-search"></i>
                Browse Skills
              </Link>
              
              <Link to="/create-skill" className="btn btn-outline">
                <i className="fas fa-plus"></i>
                List a Skill
              </Link>
              
              <button className="btn btn-outline">
                <i className="fas fa-download"></i>
                Export Bookings
              </button>
            </div>
          </div>
          
          <div className="sidebar-section">
            <h3>Upcoming Sessions</h3>
            <div className="upcoming-list">
              {userBookings
                .filter(b => b.status === 'confirmed' || b.status === 'pending')
                .slice(0, 3)
                .map(booking => (
                  <div key={booking.id} className="upcoming-item">
                    <div className="upcoming-date">
                      <div className="date-day">{formatDate(booking.date).split(' ')[0]}</div>
                      <div className="date-time">{booking.time || 'TBD'}</div>
                    </div>
                    <div className="upcoming-details">
                      <div className="upcoming-title">{booking.skillTitle || 'Skill Session'}</div>
                      <div className="upcoming-mentor">{booking.teacherName || 'Mentor'}</div>
                    </div>
                    <Link to={`/skill/${booking.skillId}`} className="upcoming-action">
                      <i className="fas fa-arrow-right"></i>
                    </Link>
                  </div>
                ))}
              
              {userBookings.filter(b => b.status === 'confirmed' || b.status === 'pending').length === 0 && (
                <div className="no-upcoming">
                  <i className="fas fa-calendar-plus"></i>
                  <p>No upcoming sessions</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="sidebar-section">
            <h3>Need Help?</h3>
            <div className="help-links">
              <a href="/help/cancellation" className="help-link">
                <i className="fas fa-times-circle"></i>
                Cancellation Policy
              </a>
              <a href="/help/rescheduling" className="help-link">
                <i className="fas fa-calendar-alt"></i>
                Rescheduling
              </a>
              <a href="/help/technical" className="help-link">
                <i className="fas fa-video"></i>
                Technical Support
              </a>
              <a href="/help/refunds" className="help-link">
                <i className="fas fa-money-bill-wave"></i>
                Refund Policy
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Bookings;