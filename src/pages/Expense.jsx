import React from 'react';
import './Pages.css';

export default function Expense() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Expense Management</h1>
        <p>Track and manage business expenses</p>
      </div>
      <div className="content-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Category</th>
              <th>Description</th>
              <th>Amount</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>2026-01-31</td>
              <td>Office Supplies</td>
              <td>Printer ink and paper</td>
              <td>₹2,500</td>
            </tr>
            <tr>
              <td>2026-01-30</td>
              <td>Utilities</td>
              <td>Electricity bill</td>
              <td>₹5,000</td>
            </tr>
            <tr>
              <td>2026-01-29</td>
              <td>Travel</td>
              <td>Client visit transport</td>
              <td>₹1,200</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
