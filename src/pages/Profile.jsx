import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import './Pages.css';

export default function Profile() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Profile</h1>
        <p>Manage your profile information</p>
      </div>
      <div className="content-card">
        <div className="profile-section">
          <div className="profile-avatar">👤</div>
          <h3>Business Owner</h3>
          <p>Mobile: {user?.mobileNumber}</p>
          {!isEditing ? (
            <button className="btn-secondary" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          ) : (
            <>
              <form>
                <div className="form-group">
                  <label>Business Name</label>
                  <input type="text" placeholder="Enter your business name" />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" placeholder="Enter your email" />
                </div>
                <div className="form-group">
                  <label>Address</label>
                  <textarea placeholder="Enter your business address"></textarea>
                </div>
                <button
                  type="button"
                  className="btn-primary"
                  onClick={() => setIsEditing(false)}
                >
                  Save Changes
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
