// Simple session management using sessionStorage
export const session = {
  setUser: (username) => {
    sessionStorage.setItem('currentUser', username);
    sessionStorage.setItem('isLoggedIn', 'true');
    sessionStorage.setItem('loginTime', Date.now().toString());
  },
  
  getUser: () => {
    return sessionStorage.getItem('currentUser');
  },
  
  isLoggedIn: () => {
    return sessionStorage.getItem('isLoggedIn') === 'true';
  },
  
  clearSession: () => {
    sessionStorage.removeItem('currentUser');
    sessionStorage.removeItem('isLoggedIn');
    sessionStorage.removeItem('loginTime');
  },
  
  getSessionDuration: () => {
    const loginTime = sessionStorage.getItem('loginTime');
    if (!loginTime) return 0;
    return Math.floor((Date.now() - parseInt(loginTime)) / 60000); // minutes
  }
};

// Guest session management
export const guestSession = {
  generateGuestId: () => {
    const guestId = 'guest_' + Date.now() + '_' + Math.random().toString(36).substr(2, 6);
    sessionStorage.setItem('guestId', guestId);
    return guestId;
  },
  
  getGuestId: () => {
    let guestId = sessionStorage.getItem('guestId');
    if (!guestId) {
      guestId = guestSession.generateGuestId();
    }
    return guestId;
  },
  
  isGuest: () => {
    const user = session.getUser();
    return user && user.startsWith('guest_');
  }
};

// Temporary data storage for bookings
export const tempStorage = {
  saveBooking: (bookingData) => {
    const user = session.getUser();
    if (!user) return false;
    
    const key = `booking_${user}`;
    const bookings = JSON.parse(localStorage.getItem(key) || '[]');
    bookings.push({
      ...bookingData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    });
    localStorage.setItem(key, JSON.stringify(bookings));
    return true;
  },
  
  getBookings: () => {
    const user = session.getUser();
    if (!user) return [];
    
    const key = `booking_${user}`;
    return JSON.parse(localStorage.getItem(key) || '[]');
  },
  
  clearUserBookings: () => {
    const user = session.getUser();
    if (user) {
      localStorage.removeItem(`booking_${user}`);
    }
  }
};