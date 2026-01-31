import React from 'react';
import './Pages.css';

export default function Reports() {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Reports</h1>
        <p>Generate and view business reports</p>
      </div>
      <div className="content-card">
        <h3>Available Reports</h3>
        <div className="report-list">
          <div className="report-item">
            <h4>📊 Monthly Income Report</h4>
            <p>Detailed breakdown of monthly income</p>
            <button className="btn-small">Generate</button>
          </div>
          <div className="report-item">
            <h4>💸 Expense Report</h4>
            <p>Complete expense tracking and analysis</p>
            <button className="btn-small">Generate</button>
          </div>
          <div className="report-item">
            <h4>💰 Salary Report</h4>
            <p>Employee salary disbursement summary</p>
            <button className="btn-small">Generate</button>
          </div>
          <div className="report-item">
            <h4>✓ Attendance Report</h4>
            <p>Monthly attendance summary</p>
            <button className="btn-small">Generate</button>
          </div>
          <div className="report-item">
            <h4>📈 Profit & Loss Statement</h4>
            <p>Financial performance overview</p>
            <button className="btn-small">Generate</button>
          </div>
        </div>
      </div>
    </div>
  );
}
