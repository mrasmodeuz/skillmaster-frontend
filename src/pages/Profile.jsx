import React from 'react';
import { useAuth } from '../context/AuthContext';


const Profile = () => {
  const { user, updateUser } = useAuth();

  if (!user) {
    return (
      <div className="profile-page">
        <div className="container">
          <h1>My Profile</h1>
          <p>Please login to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="container">
        <h1>My Profile</h1>
        {user && (
          <div className="profile-card">
            <div className="profile-header">
              <div className="profile-avatar">
                {user.name?.charAt(0) || 'U'}
              </div>
              <h2>{user.name || 'User'}</h2>
              <p>{user.email || 'No email provided'}</p>
            </div>
            <div className="profile-stats">
              <div className="stat">
                <h3>Credits</h3>
                <p>{user.credits || 0}</p>
              </div>
              <div className="stat">
                <h3>Skills Teaching</h3>
                <p>{user.skills?.length || 0}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
