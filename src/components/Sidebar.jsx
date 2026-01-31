import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Sidebar.css';

export default function Sidebar() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: '📊' },
    { path: '/attendance', label: 'Attendance', icon: '✓' },
    { path: '/salary', label: 'Salary', icon: '💰' },
    { path: '/expense', label: 'Expense', icon: '💸' },
    { path: '/documents', label: 'Documents', icon: '📄' },
    { path: '/income', label: 'Income', icon: '📈' },
    { path: '/investments', label: 'Investments', icon: '🏦' },
    { path: '/my-sites', label: 'My Sites', icon: '📍' },
    { path: '/reports', label: 'Reports', icon: '📋' },
    { path: '/profile', label: 'My Profile', icon: '👤' },
    { path: '/settings', label: 'Settings', icon: '⚙️' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Vyapar</h2>
      </div>

      <nav className="sidebar-menu">
        {menuItems.map((item) => (
          <Link key={item.path} to={item.path} className="menu-item">
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button onClick={handleLogout} className="logout-btn">
          🚪 Logout
        </button>
      </div>
    </aside>
  );
}
