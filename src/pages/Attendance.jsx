import React from 'react';
import './Pages.css';

export default function Attendance() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Attendance</h1>
        <p>Manage employee attendance records</p>
      </div>
      <div className="content-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Employee Name</th>
              <th>Date</th>
              <th>Status</th>
              <th>Hours</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>John Doe</td>
              <td>2026-01-31</td>
              <td><span className="badge present">Present</span></td>
              <td>8.0</td>
            </tr>
            <tr>
              <td>Jane Smith</td>
              <td>2026-01-31</td>
              <td><span className="badge absent">Absent</span></td>
              <td>0.0</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
