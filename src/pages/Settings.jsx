import React, { useState } from 'react';
import './Pages.css';

export default function Settings() {
  const [settings, setSettings] = useState({
    notifications: true,
    darkMode: false,
    language: 'en',
    currency: 'INR',
  });

  const handleSettingChange = (key) => {
    setSettings({
      ...settings,
      [key]: !settings[key],
    });
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your application preferences</p>
      </div>
      <div className="content-card">
        <div className="settings-section">
          <h3>Preferences</h3>
          <div className="setting-item">
            <label>Enable Notifications</label>
            <input
              type="checkbox"
              checked={settings.notifications}
              onChange={() => handleSettingChange('notifications')}
            />
          </div>
          <div className="setting-item">
            <label>Dark Mode</label>
            <input
              type="checkbox"
              checked={settings.darkMode}
              onChange={() => handleSettingChange('darkMode')}
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>General</h3>
          <div className="setting-item">
            <label>Language</label>
            <select
              value={settings.language}
              onChange={(e) =>
                setSettings({ ...settings, language: e.target.value })
              }
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="es">Spanish</option>
            </select>
          </div>
          <div className="setting-item">
            <label>Currency</label>
            <select
              value={settings.currency}
              onChange={(e) =>
                setSettings({ ...settings, currency: e.target.value })
              }
            >
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
            </select>
          </div>
        </div>

        <button className="btn-primary">Save Settings</button>
      </div>
    </div>
  );
}
