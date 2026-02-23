import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const { user, logout, isAuthenticated } = useAuth();

  return (
    <header>
      <div className="header-container">
        <div className="logo">
          <div className="logo-icon">
            <i className="fas fa-dumbbell"></i>
          </div>
          <div className="logo-text">SKILL<span>MASTER</span></div>
        </div>
        
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            The Gym
          </NavLink>
          <NavLink to="/workouts" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Daily Workouts
          </NavLink>
          <NavLink to="/impact" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Impact Board
          </NavLink>
          <NavLink to="/leaderboards" className={({ isActive }) => isActive ? 'nav-item active' : 'nav-item'}>
            Leaderboards
          </NavLink>
        </div>
        
        <div className="user-stats">
          {isAuthenticated ? (
            <>
              <div className="stat-badge">
                <i className="fas fa-fire stat-icon"></i>
                <div>
                  <div className="stat-value">{user?.streak || 0}</div>
                  <div className="stat-label">Day Streak</div>
                </div>
              </div>
              <div className="stat-badge">
                <i className="fas fa-bolt stat-icon"></i>
                <div>
                  <div className="stat-value">{user?.impactScore || 0}</div>
                  <div className="stat-label">Impact Score</div>
                </div>
              </div>
              <button onClick={logout} className="btn btn-secondary">
                <i className="fas fa-sign-out-alt"></i> Logout
              </button>
            </>
          ) : (
            <div style={{ display: 'flex', gap: '15px' }}>
              <Link to="/login" className="btn btn-primary">
                <i className="fas fa-sign-in-alt"></i> Login
              </Link>
              <Link to="/register" className="btn btn-secondary">
                <i className="fas fa-user-plus"></i> Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;