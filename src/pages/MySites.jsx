import React from 'react';
import './Pages.css';

export default function MySites() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>My Sites</h1>
        <p>Manage your business locations and sites</p>
      </div>
      <div className="dashboard-grid">
        <div className="card">
          <h3>📍 Main Office</h3>
          <p>123 Business Street, City, State 12345</p>
          <p className="status">Active</p>
        </div>
        <div className="card">
          <h3>📍 Branch Office</h3>
          <p>456 Market Avenue, Town, State 67890</p>
          <p className="status">Active</p>
        </div>
        <div className="card">
          <h3>📍 Warehouse</h3>
          <p>789 Industrial Road, District, State 11111</p>
          <p className="status">Active</p>
        </div>
      </div>
    </div>
  );
}
