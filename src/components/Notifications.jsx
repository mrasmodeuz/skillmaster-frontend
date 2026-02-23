
import React, { useState, useEffect, useRef } from 'react';
import './Notifications.css';

const Notifications = () => {
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      type: 'success',
      icon: 'fa-check-circle',
      title: 'Booking Confirmed',
      message: 'Your session with Maria J. for Budget Cooking has been confirmed',
      time: '10 min ago',
      read: false
    },
    {
      id: 2,
      type: 'info',
      icon: 'fa-info-circle',
      title: 'New Skill Available',
      message: 'Tom B. just listed "Home Repair Basics" - check it out!',
      time: '1 hour ago',
      read: false
    },
    {
      id: 3,
      type: 'reminder',
      icon: 'fa-calendar-alt',
      title: 'Session Reminder',
      message: 'Your Mindfulness Meditation session starts in 30 minutes',
      time: '2 hours ago',
      read: true
    },
    {
      id: 4,
      type: 'credit',
      icon: 'fa-coins',
      title: 'Credits Added',
      message: 'You earned 120 credits for teaching "Public Speaking"',
      time: '1 day ago',
      read: true
    }
  ]);

  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const unreadCount = notifications.filter(n => !n.read).length;

  const markAsRead = (id) => {
    setNotifications(notifications.map(notification =>
      notification.id === id ? { ...notification, read: true } : notification
    ));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(notification => ({ ...notification, read: true })));
  };

  const getNotificationIconClass = (type) => {
    switch (type) {
      case 'success': return 'fas fa-check-circle';
      case 'info': return 'fas fa-info-circle';
      case 'warning': return 'fas fa-exclamation-triangle';
      case 'error': return 'fas fa-times-circle';
      case 'reminder': return 'fas fa-calendar-alt';
      case 'credit': return 'fas fa-coins';
      default: return 'fas fa-bell';
    }
  };

  return (
    <div className="notifications" ref={dropdownRef}>
      <button 
        className="notification-bell"
        onClick={() => setDropdownOpen(!dropdownOpen)}
        aria-label="Notifications"
      >
        <i className="fas fa-bell"></i>
        {unreadCount > 0 && (
          <span className="notification-count">{unreadCount}</span>
        )}
      </button>

      {dropdownOpen && (
        <div className="notification-dropdown">
          <div className="notification-header">
            <h3>Notifications</h3>
            {unreadCount > 0 && (
              <button className="mark-all-read" onClick={markAllAsRead}>
                Mark all as read
              </button>
            )}
          </div>

          {notifications.length === 0 ? (
            <div className="no-notifications">
              <i className="fas fa-bell-slash" style={{ fontSize: '2rem', marginBottom: '10px', opacity: 0.5 }}></i>
              <p>No notifications yet</p>
            </div>
          ) : (
            <div className="notification-list">
              {notifications.map(notification => (
                <div 
                  key={notification.id} 
                  className={`notification-item ${notification.read ? '' : 'unread'}`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="notification-icon">
                    <i className={getNotificationIconClass(notification.type)}></i>
                  </div>
                  <div className="notification-content">
                    <div className="notification-text">
                      <strong>{notification.title}</strong>
                      <br />
                      {notification.message}
                    </div>
                    <div className="notification-time">{notification.time}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default Notifications;
