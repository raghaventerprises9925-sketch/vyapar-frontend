import React from 'react';
import './Pages.css';

export default function Documents() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Documents</h1>
        <p>Store and manage important business documents</p>
      </div>
      <div className="content-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>Document Name</th>
              <th>Type</th>
              <th>Date Added</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Business License</td>
              <td>Certificate</td>
              <td>2025-12-15</td>
              <td><button className="btn-small">Download</button></td>
            </tr>
            <tr>
              <td>Tax Return 2025</td>
              <td>Tax Document</td>
              <td>2026-01-20</td>
              <td><button className="btn-small">Download</button></td>
            </tr>
            <tr>
              <td>Insurance Policy</td>
              <td>Policy</td>
              <td>2025-11-10</td>
              <td><button className="btn-small">Download</button></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
