import React from 'react';
import './Pages.css';

export default function Investments() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Investments</h1>
        <p>Manage and track your investments</p>
      </div>
      <div className="dashboard-grid">
        <div className="card">
          <h3>Total Investments</h3>
          <p className="amount">₹5,00,000</p>
        </div>
        <div className="card">
          <h3>Current Returns</h3>
          <p className="amount">₹45,000</p>
        </div>
      </div>
      <div className="content-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Investment Type</th>
              <th>Amount</th>
              <th>Date</th>
              <th>Returns</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Mutual Fund</td>
              <td>₹2,00,000</td>
              <td>2025-06-15</td>
              <td>₹20,000</td>
              <td><span className="badge positive">Growing</span></td>
            </tr>
            <tr>
              <td>Fixed Deposit</td>
              <td>₹3,00,000</td>
              <td>2025-08-20</td>
              <td>₹25,000</td>
              <td><span className="badge positive">Active</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
