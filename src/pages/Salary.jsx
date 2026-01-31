import React from 'react';
import './Pages.css';

export default function Salary() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Salary Management</h1>
        <p>View and manage employee salaries</p>
      </div>
      <div className="content-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Base Salary</th>
              <th>Deductions</th>
              <th>Net Salary</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>₹50,000</td>
              <td>₹5,000</td>
              <td>₹45,000</td>
              <td><span className="badge paid">Paid</span></td>
            </tr>
            <tr>
              <td>Jane Smith</td>
              <td>₹45,000</td>
              <td>₹4,500</td>
              <td>₹40,500</td>
              <td><span className="badge pending">Pending</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
