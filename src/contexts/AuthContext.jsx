import React, { createContext, useState, useContext } from 'react';
import { registerUser, loginUser, logoutUser } from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('authToken'));

  // Send OTP to mobile
  const sendOtp = async (mobileNumber) => {
    setLoading(true);
    setError(null);
    try {
      const response = await registerUser(mobileNumber);
      if (response.success || response.status === 'OTP_SENT') {
        return { success: true, message: 'OTP sent successfully' };
      } else {
        setError(response.message || 'Failed to send OTP');
        return { success: false, message: response.message };
      }
    } catch (err) {
      const errorMsg = err.message || 'Failed to send OTP';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  // Verify OTP and login
  const loginWithMobile = async (mobileNumber, otp) => {
    setLoading(true);
    setError(null);
    try {
      const response = await loginUser(mobileNumber, otp);
      
      if (response.success || response.token) {
        const authToken = response.token || response.access_token;
        const userData = response.user || { mobileNumber, id: response.userId };
        
        setUser(userData);
        setToken(authToken);
        setIsAuthenticated(true);
        
        // Store token and user info
        localStorage.setItem('authToken', authToken);
        localStorage.setItem('userMobile', mobileNumber);
        localStorage.setItem('user', JSON.stringify(userData));
        
        return { success: true, message: 'Login successful' };
      } else {
        const errorMsg = response.message || 'Invalid OTP';
        setError(errorMsg);
        return { success: false, message: errorMsg };
      }
    } catch (err) {
      const errorMsg = err.message || 'Login failed';
      setError(errorMsg);
      return { success: false, message: errorMsg };
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      if (token) {
        await logoutUser(token);
      }
    } catch (err) {
      console.error('Logout API error:', err);
    } finally {
      setUser(null);
      setIsAuthenticated(false);
      setToken(null);
      localStorage.removeItem('authToken');
      localStorage.removeItem('userMobile');
      localStorage.removeItem('user');
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider 
      value={{ 
        user, 
        isAuthenticated, 
        loginWithMobile, 
        sendOtp,
        logout, 
        loading, 
        error, 
        token 
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
