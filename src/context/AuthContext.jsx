import React, { createContext, useState, useContext, useEffect } from 'react';
import { authAPI } from '../api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Check if user is logged in on app load
    const storedUser = localStorage.getItem('skillmater_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error('Error parsing stored user:', e);
        localStorage.removeItem('skillmater_user');
      }
    }
    
    // Try to get fresh user data from API
    const token = localStorage.getItem('skillmater_token');
    if (token) {
      authAPI.getProfile()
        .then(response => {
          if (response.success) {
            setUser(response.user);
            localStorage.setItem('skillmater_user', JSON.stringify(response.user));
          }
        })
        .catch(err => {
          console.error('Failed to get current user:', err);
          // Clear invalid token
          localStorage.removeItem('skillmater_token');
          localStorage.removeItem('skillmater_user');
        })
        .finally(() => {
          setIsLoading(false);
        });
    } else {
      setIsLoading(false);
    }
  }, []);

  const login = async (credentials) => {
    try {
      setError(null);
      const response = await authAPI.login(credentials);
      
      if (response.success) {
        setUser(response.user);
        // FIX: Token is inside response.user.token, not response.token
        localStorage.setItem('skillmater_token', response.user.token || 'mock-token');
        localStorage.setItem('skillmater_user', JSON.stringify(response.user));
        return { success: true, user: response.user };
      } else {
        setError(response.message || 'Login failed');
        return { success: false, error: response.message };
      }
    } catch (err) {
      setError(err.message || 'Login failed');
      return { success: false, error: err.message };
    }
  };

const register = async (userData) => {
  try {
    setError(null);
    
    // DEBUG: Log exactly what's being sent
    console.log('Sending to backend:', JSON.stringify(userData, null, 2));
    
    const response = await authAPI.register(userData);
    
    // DEBUG: Log what comes back
    console.log('Response from backend:', response);
    
    if (response.success) {
      setUser(response.user);
      localStorage.setItem('skillmater_token', response.user.token || 'mock-token');
      localStorage.setItem('skillmater_user', JSON.stringify(response.user));
      return { success: true, user: response.user };
    } else {
      setError(response.message || 'Registration failed');
      return { success: false, error: response.message };
    }
  } catch (err) {
    setError(err.message || 'Registration failed');
    return { success: false, error: err.message };
  }
};

  const logout = () => {
    setUser(null);
    localStorage.removeItem('skillmater_token');
    localStorage.removeItem('skillmater_user');
    authAPI.logout();
    return { success: true };
  };

  const updateUser = (updates) => {
    const updatedUser = { ...user, ...updates };
    setUser(updatedUser);
    localStorage.setItem('skillmater_user', JSON.stringify(updatedUser));
  };

  const addCredits = (amount) => {
    if (user) {
      const updatedUser = { 
        ...user, 
        credits: (user.credits || 0) + amount 
      };
      setUser(updatedUser);
      localStorage.setItem('skillmater_user', JSON.stringify(updatedUser));
    }
  };

  const deductCredits = (amount) => {
    if (user && user.credits >= amount) {
      const updatedUser = { 
        ...user, 
        credits: user.credits - amount 
      };
      setUser(updatedUser);
      localStorage.setItem('skillmater_user', JSON.stringify(updatedUser));
      return true;
    }
    return false;
  };

  const addSkill = (skill) => {
    if (user) {
      const updatedUser = { 
        ...user, 
        skills: [...(user.skills || []), skill] 
      };
      setUser(updatedUser);
      localStorage.setItem('skillmater_user', JSON.stringify(updatedUser));
    }
  };

  const value = {
    user,
    isLoading,
    error,
    login,
    register,
    logout,
    updateUser,
    addCredits,
    deductCredits,
    addSkill,
    isAuthenticated: !!user,
    clearError: () => setError(null)
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; // END OF AuthProvider - No extra closing brace here!

// This should be at the TOP LEVEL, not inside AuthProvider
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};