import React from 'react';
import './Pages.css';

export default function Income() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Income</h1>
        <p>Track your business income and revenue</p>
      </div>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Total Income (This Month)</h3>
          <p className="amount">₹1,50,000</p>
        </div>
        <div className="card">
          <h3>Total Income (This Year)</h3>
          <p className="amount">₹15,50,000</p>
        </div>
      </div>
      <div className="content-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Source</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2026-01-31</td>
              <td>Service</td>
              <td>Professional services rendered</td>
              <td>₹25,000</td>
            </tr>
            <tr>
              <td>2026-01-30</td>
              <td>Products</td>
              <td>Product sales</td>
              <td>₹50,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
