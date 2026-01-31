import React from 'react';
import './ProtectedRoute.css';

export default function ProtectedRoute({ isAuthenticated, children }) {
  if (!isAuthenticated) {
    return (
      <div className="protected-error">
        <h2>Access Denied</h2>
        <p>Please login to access this page</p>
      </div>
    );
  }
  return children;
}
