// src/services/api.js
const API_URL = 'http://localhost:5000/api';

export const api = {
  async register(userData) {
    console.log('📤 API.register received:', userData);
    
    // Make sure all required fields are present
    const dataToSend = {
      name: userData.name,
      username: userData.username, // This is now included
      email: userData.email,
      password: userData.password,
      role: userData.role || 'learner'
    };
    
    console.log('📤 Sending to backend:', dataToSend);
    
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(dataToSend)
    });
    
    const data = await response.json();
    console.log('📥 Response from backend:', data);
    return data;
  },

  async login(credentials) {
    const response = await fetch(`${API_URL}/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials)
    });
    return response.json();
  },

  async getSkills() {
    const response = await fetch(`${API_URL}/skills`);
    return response.json();
  }
};