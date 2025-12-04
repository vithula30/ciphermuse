import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const Settings = () => {
  const [settings, setSettings] = useState({
    theme: 'dark',
    soundVolume: 50,
    notifications: true,
    autoSave: true
  });

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = () => {
    const stored = localStorage.getItem('ciphermuseSettings');
    if (stored) {
      setSettings(JSON.parse(stored));
    }
  };

  const saveSettings = (newSettings) => {
    setSettings(newSettings);
    localStorage.setItem('ciphermuseSettings', JSON.stringify(newSettings));
    toast.success('Settings saved');
  };

  const handleThemeChange = (theme) => {
    const newSettings = { ...settings, theme };
    saveSettings(newSettings);
    // Apply theme (would need to implement theme context)
    document.body.setAttribute('data-theme', theme);
  };

  const handleVolumeChange = (e) => {
    const volume = parseInt(e.target.value);
    const newSettings = { ...settings, soundVolume: volume };
    setSettings(newSettings);
    localStorage.setItem('ciphermuseSettings', JSON.stringify(newSettings));
    // Don't show toast on every volume change
  };

  const handleToggle = (key) => {
    const newSettings = { ...settings, [key]: !settings[key] };
    saveSettings(newSettings);
  };

  const resetSettings = () => {
    if (window.confirm('Reset all settings to default?')) {
      const defaultSettings = {
        theme: 'dark',
        soundVolume: 50,
        notifications: true,
        autoSave: true
      };
      saveSettings(defaultSettings);
      document.body.setAttribute('data-theme', 'dark');
    }
  };

  return (
    <motion.div 
      className="settings page-container"
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -30, scale: 0.95 }}
      transition={{ 
        duration: 0.5,
        ease: [0.4, 0, 0.2, 1]
      }}
    >
      {/* Halloween Background */}
      <div className="halloween-bg">
        <div className="pumpkin-float pumpkin-1">
          <svg viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="55" rx="32" ry="28" fill="rgba(255, 107, 53, 0.12)" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5"/>
            <ellipse cx="50" cy="55" rx="25" ry="28" fill="none" stroke="rgba(255, 107, 53, 0.18)" strokeWidth="0.8"/>
            <path d="M45 22C45 22 50 18 55 22" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5" strokeLinecap="round"/>
            <polygon points="38,45 43,50 38,55" fill="rgba(255, 107, 53, 0.3)"/>
            <polygon points="62,45 57,50 62,55" fill="rgba(255, 107, 53, 0.3)"/>
            <path d="M35 65C35 65 50 70 65 65" stroke="rgba(255, 107, 53, 0.3)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        
        <div className="pumpkin-float pumpkin-2">
          <svg viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="55" rx="32" ry="28" fill="rgba(255, 107, 53, 0.12)" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5"/>
            <ellipse cx="50" cy="55" rx="25" ry="28" fill="none" stroke="rgba(255, 107, 53, 0.18)" strokeWidth="0.8"/>
            <path d="M45 22C45 22 50 18 55 22" stroke="rgba(255, 107, 53, 0.25)" strokeWidth="1.5" strokeLinecap="round"/>
            <polygon points="38,45 43,50 38,55" fill="rgba(255, 107, 53, 0.3)"/>
            <polygon points="62,45 57,50 62,55" fill="rgba(255, 107, 53, 0.3)"/>
            <path d="M35 65C35 65 50 70 65 65" stroke="rgba(255, 107, 53, 0.3)" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>

        <div className="halloween-moon">
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="35" fill="rgba(255, 107, 53, 0.15)" stroke="rgba(255, 107, 53, 0.3)" strokeWidth="2"/>
            <circle cx="45" cy="40" r="4" fill="rgba(255, 107, 53, 0.2)"/>
            <circle cx="55" cy="52" r="5" fill="rgba(255, 107, 53, 0.2)"/>
          </svg>
        </div>

        <div className="gradient-blob blob-1" />
        <div className="gradient-blob blob-2" />
        <div className="fog-layer" />
      </div>

      <div className="page-header">
        <h1 className="page-title">Settings</h1>
        <p className="page-subtitle">
          Customize your CipherMuse experience
        </p>
      </div>

      {/* Profile Section */}
      <motion.div 
        className="profile-section card"
        initial={{ opacity: 0, y: -20, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ 
          delay: 0.1,
          duration: 0.6,
          ease: [0.4, 0, 0.2, 1]
        }}
      >
        <div className="profile-content">
          <div className="profile-avatar">
            <img src="/assets/logo.png" alt="Profile" className="profile-logo" />
          </div>
          <div className="profile-info">
            <h2 className="profile-name">{localStorage.getItem('username') || 'Guest User'}</h2>
            <p className="profile-email">{localStorage.getItem('userEmail') || 'guest@ciphermuse.com'}</p>
            <button 
              className="btn btn-secondary logout-btn-profile"
              onClick={() => {
                localStorage.removeItem('isAuthenticated');
                localStorage.removeItem('username');
                localStorage.removeItem('userEmail');
                toast.success('Logged out successfully');
                window.location.href = '/login';
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M6 14H3C2.46957 14 1.96086 13.7893 1.58579 13.4142C1.21071 13.0391 1 12.5304 1 12V4C1 3.46957 1.21071 2.96086 1.58579 2.58579C1.96086 2.21071 2.46957 2 3 2H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M10 11L14 8L10 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M14 8H6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              Logout
            </button>
          </div>
        </div>
      </motion.div>

      <div className="settings-grid">
        <motion.div 
          className="settings-section card"
          initial={{ opacity: 0, x: -40, scale: 0.95 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{ 
            delay: 0.15,
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <h3 className="section-heading">Audio</h3>
          
          <div className="setting-item">
            <div className="setting-info">
              <label className="setting-label">Sound Volume</label>
              <p className="setting-desc">Adjust notification and preview volume</p>
            </div>
            <div className="volume-control">
              <input 
                type="range" 
                min="0" 
                max="100" 
                value={settings.soundVolume}
                onChange={handleVolumeChange}
                className="volume-slider"
              />
              <span className="volume-value">{settings.soundVolume}%</span>
            </div>
          </div>
        </motion.div>

        <motion.div 
          className="settings-section card"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            delay: 0.45,
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <h3 className="section-heading">Preferences</h3>
          
          <div className="setting-item">
            <div className="setting-info">
              <label className="setting-label">Notifications</label>
              <p className="setting-desc">Show success and error notifications</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.notifications}
                onChange={() => handleToggle('notifications')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label className="setting-label">Auto-save to Gallery</label>
              <p className="setting-desc">Automatically save encrypted items to gallery</p>
            </div>
            <label className="toggle-switch">
              <input 
                type="checkbox" 
                checked={settings.autoSave}
                onChange={() => handleToggle('autoSave')}
              />
              <span className="toggle-slider"></span>
            </label>
          </div>
        </motion.div>

        <motion.div 
          className="settings-section card"
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ 
            delay: 0.6,
            duration: 0.6,
            ease: [0.4, 0, 0.2, 1]
          }}
        >
          <h3 className="section-heading">Danger Zone</h3>
          
          <div className="setting-item">
            <div className="setting-info">
              <label className="setting-label">Reset Settings</label>
              <p className="setting-desc">Restore all settings to default values</p>
            </div>
            <button className="btn btn-secondary" onClick={resetSettings}>
              Reset All
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Settings;
