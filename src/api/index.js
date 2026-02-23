// src/api/index.js
const API_BASE_URL = 'http://localhost:5000/api';

// Helper function for API requests
// Update your src/api/index.js - apiRequest function:
const apiRequest = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;

  // Get token from localStorage
  const token = localStorage.getItem('skillmater_token');
  
  const config = {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token && { 'Authorization': `Bearer ${token}` }), // Add auth header
      ...options.headers,
    },
  };

  if (options.body) {
    config.body = JSON.stringify(options.body);
  }

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || `HTTP error! status: ${response.status}`);
    }

    return data;
  } catch (error) {
    console.error(`API Error (${endpoint}):`, error);
    throw error;
  }
};

// Auth API (Only define once!)
export const authAPI = {
  login: async (credentials) => {
    return await apiRequest('/login', {
      method: 'POST',
      body: credentials,
    });
  },

  register: async (userData) => {
    return await apiRequest('/register', {
      method: 'POST',
      body: userData,
    });
  },

  logout: async () => {
    return await apiRequest('/logout', {
      method: 'POST',
    });
  },

  getProfile: async () => {
    return await apiRequest('/profile');
  },

  // This is what AuthContext expects
  getCurrentUser: async () => {
    return await apiRequest('/profile'); // Same as getProfile
  },

  updateProfile: async (profileData) => {
    return await apiRequest('/profile', {
      method: 'PUT',
      body: profileData,
    });
  },
};

// Skills API
export const skillsAPI = {
  getAllSkills: async () => {
    return await apiRequest('/skills');
  },

  getSkillById: async (id) => {
    return await apiRequest(`/skills/${id}`);
  },

  createSkill: async (skillData) => {
    return await apiRequest('/skills', {
      method: 'POST',
      body: skillData,
    });
  },

  updateSkill: async (id, updates) => {
    return await apiRequest(`/skills/${id}`, {
      method: 'PUT',
      body: updates,
    });
  },

  deleteSkill: async (id) => {
    return await apiRequest(`/skills/${id}`, {
      method: 'DELETE',
    });
  },
};

// Bookings API
export const bookingsAPI = {
  getBookings: async () => {
    return await apiRequest('/bookings');
  },

  createBooking: async (bookingData) => {
    return await apiRequest('/bookings', {
      method: 'POST',
      body: bookingData,
    });
  },

  updateBooking: async (id, updates) => {
    return await apiRequest(`/bookings/${id}`, {
      method: 'PUT',
      body: updates,
    });
  },

  cancelBooking: async (id) => {
    return await apiRequest(`/bookings/${id}/cancel`, {
      method: 'PUT',
    });
  },

  getBookingById: async (id) => {
    return await apiRequest(`/bookings/${id}`);
  },
};

// Users API
export const usersAPI = {
  getMentors: async () => {
    return await apiRequest('/mentors');
  },

  getMentorById: async (id) => {
    return await apiRequest(`/mentors/${id}`);
  },

  becomeMentor: async (mentorData) => {
    return await apiRequest('/become-mentor', {
      method: 'POST',
      body: mentorData,
    });
  },
};

// Reviews API
export const reviewsAPI = {
  getReviews: async (skillId) => {
    return await apiRequest(`/reviews?skillId=${skillId}`);
  },

  createReview: async (reviewData) => {
    return await apiRequest('/reviews', {
      method: 'POST',
      body: reviewData,
    });
  },

  updateReview: async (id, updates) => {
    return await apiRequest(`/reviews/${id}`, {
      method: 'PUT',
      body: updates,
    });
  },

  deleteReview: async (id) => {
    return await apiRequest(`/reviews/${id}`, {
      method: 'DELETE',
    });
  },
};

// Payments API
export const paymentsAPI = {
  createPayment: async (paymentData) => {
    return await apiRequest('/payments', {
      method: 'POST',
      body: paymentData,
    });
  },

  verifyPayment: async (paymentId) => {
    return await apiRequest(`/payments/${paymentId}/verify`);
  },

  getPaymentHistory: async () => {
    return await apiRequest('/payments/history');
  },
};

export default {
  skills: skillsAPI,
  bookings: bookingsAPI,
  auth: authAPI,
  users: usersAPI,
  reviews: reviewsAPI,
  payments: paymentsAPI,
};