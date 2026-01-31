import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const loginWithMobile = (mobileNumber) => {
    // Mock authentication - replace with actual API call
    setUser({ mobileNumber, id: Date.now() });
    setIsAuthenticated(true);
    localStorage.setItem('userMobile', mobileNumber);
  };

  const logout = () => {
    setUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('userMobile');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loginWithMobile, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
