import React from 'react';
import './Pages.css';

export default function Dashboard() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Welcome to your Vyapar Dashboard</p>
      </div>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Total Income</h3>
          <p className="amount">₹0</p>
        </div>
        <div className="card">
          <h3>Total Expense</h3>
          <p className="amount">₹0</p>
        </div>
        <div className="card">
          <h3>Total Salary</h3>
          <p className="amount">₹0</p>
        </div>
        <div className="card">
          <h3>Investments</h3>
          <p className="amount">₹0</p>
        </div>
      </div>
    </div>
  );
}
