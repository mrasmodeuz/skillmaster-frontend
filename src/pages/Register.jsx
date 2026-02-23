import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    userType: 'learner'
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  
  if (!validateForm()) return;
  
  setLoading(true);
  try {
    // Generate username from email (take part before @)
    const generatedUsername = formData.email.split('@')[0];
    
    const userData = {
      name: formData.fullName,
      username: generatedUsername, // Add username field
      email: formData.email,
      password: formData.password,
      role: formData.userType,
      createdAt: new Date().toISOString()
    };
    
    console.log('📤 Sending userData:', userData); // Debug log
    
    await register(userData);
    navigate(formData.userType === 'mentor' ? '/become-mentor' : '/dashboard');
  } catch (error) {
    console.error('❌ Registration error:', error);
    setErrors({ submit: error.message });
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="register-page">
      <div className="container">
        <div className="register-wrapper">
          <div className="register-header">
            <h1>Join SkillMentor</h1>
            <p>Start your journey as a learner or mentor</p>
          </div>
          
          <div className="user-type-selector">
            <div 
              className={`type-option ${formData.userType === 'learner' ? 'active' : ''}`}
              onClick={() => setFormData({ ...formData, userType: 'learner' })}
            >
              <div className="option-icon">
                <i className="fas fa-graduation-cap"></i>
              </div>
              <div className="option-content">
                <h3>As a Learner</h3>
                <p>Book sessions with expert mentors</p>
              </div>
            </div>
            
            <div 
              className={`type-option ${formData.userType === 'mentor' ? 'active' : ''}`}
              onClick={() => setFormData({ ...formData, userType: 'mentor' })}
            >
              <div className="option-icon">
                <i className="fas fa-chalkboard-teacher"></i>
              </div>
              <div className="option-content">
                <h3>As a Mentor</h3>
                <p>Share your skills and earn</p>
              </div>
            </div>
          </div>
          
          <form onSubmit={handleSubmit} className="register-form">
            <div className="form-group">
              <label htmlFor="fullName">Full Name</label>
              <input
                type="text"
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                placeholder="Enter your full name"
                className={errors.fullName ? 'error' : ''}
              />
              {errors.fullName && <span className="error-message">{errors.fullName}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                type="email"
                id="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="your.email@example.com"
                className={errors.email ? 'error' : ''}
              />
              {errors.email && <span className="error-message">{errors.email}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                type="password"
                id="password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                placeholder="Create a strong password"
                className={errors.password ? 'error' : ''}
              />
              {errors.password && <span className="error-message">{errors.password}</span>}
            </div>
            
            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                type="password"
                id="confirmPassword"
                value={formData.confirmPassword}
                onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                placeholder="Confirm your password"
                className={errors.confirmPassword ? 'error' : ''}
              />
              {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
            </div>
            
            {errors.submit && (
              <div className="form-error">
                <i className="fas fa-exclamation-circle"></i>
                {errors.submit}
              </div>
            )}
            
            <div className="form-footer">
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <i className="fas fa-spinner fa-spin"></i>
                    Creating Account...
                  </>
                ) : (
                  <>
                    <i className="fas fa-user-plus"></i>
                    Create Account
                  </>
                )}
              </button>
              
              <p className="terms-text">
                By creating an account, you agree to our{' '}
                <Link to="/terms">Terms of Service</Link> and{' '}
                <Link to="/privacy">Privacy Policy</Link>
              </p>
              
              <p className="login-link">
                Already have an account? <Link to="/login">Login here</Link>
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;