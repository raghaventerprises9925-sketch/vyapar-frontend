import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Login.css';

export default function Login() {
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [showOtp, setShowOtp] = useState(false);
  const [error, setError] = useState('');
  const { loginWithMobile, sendOtp, loading } = useAuth();
  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();
    if (mobile.length === 10 && /^\d+$/.test(mobile)) {
      setError('');
      const result = await sendOtp(mobile);
      if (result.success) {
        setShowOtp(true);
      } else {
        setError(result.message || 'Failed to send OTP');
      }
    } else {
      setError('Please enter a valid 10-digit mobile number');
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    if (otp.length === 4) {
      const result = await loginWithMobile(mobile, otp);
      if (result.success) {
        navigate('/dashboard');
      } else {
        setError(result.message || 'Invalid OTP');
      }
    } else {
      setError('Please enter a valid 4-digit OTP');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Vyapar</h1>
        <p className="subtitle">Business Management System</p>

        {!showOtp ? (
          <form onSubmit={handleSendOtp}>
            <div className="form-group">
              <label>Mobile Number</label>
              <input
                type="text"
                placeholder="Enter 10-digit mobile number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value.slice(0, 10))}
                maxLength="10"
                disabled={loading}
              />
            </div>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Sending...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp}>
            <div className="form-group">
              <label>OTP Sent to {mobile}</label>
              <input
                type="text"
                placeholder="Enter 4-digit OTP"
                value={otp}
                onChange={(e) => setOtp(e.target.value.slice(0, 4))}
                maxLength="4"
                disabled={loading}
              />
            </div>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn-primary" disabled={loading}>
              {loading ? 'Verifying...' : 'Verify OTP'}
            </button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setShowOtp(false);
                setOtp('');
                setError('');
              }}
              disabled={loading}
            >
              Change Number
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
