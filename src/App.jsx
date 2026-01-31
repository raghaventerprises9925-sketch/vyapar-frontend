import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import Sidebar from './components/Sidebar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Attendance from './pages/Attendance';
import Salary from './pages/Salary';
import Expense from './pages/Expense';
import Documents from './pages/Documents';
import Income from './pages/Income';
import Investments from './pages/Investments';
import MySites from './pages/MySites';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import Settings from './pages/Settings';

function App() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // Check if user was previously logged in
    const savedMobile = localStorage.getItem('userMobile');
    if (savedMobile && !isAuthenticated) {
      // Auto-login if user exists
    }
  }, [isAuthenticated]);

  return (
    <BrowserRouter>
      <div className="app">
        {isAuthenticated && <Sidebar />}
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/attendance"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Attendance />
              </ProtectedRoute>
            }
          />
          <Route
            path="/salary"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Salary />
              </ProtectedRoute>
            }
          />
          <Route
            path="/expense"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Expense />
              </ProtectedRoute>
            }
          />
          <Route
            path="/documents"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Documents />
              </ProtectedRoute>
            }
          />
          <Route
            path="/income"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Income />
              </ProtectedRoute>
            }
          />
          <Route
            path="/investments"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Investments />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-sites"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <MySites />
              </ProtectedRoute>
            }
          />
          <Route
            path="/reports"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Reports />
              </ProtectedRoute>
            }
          />
          <Route
            path="/profile"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/settings"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Settings />
              </ProtectedRoute>
            }
          />
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="*" element={<Navigate to="/login" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
