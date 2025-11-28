import { useState } from 'react'
import { Save, Bell, Shield, User, Mail, Lock } from 'lucide-react'
import './Settings.css'

function Settings() {
  const [settings, setSettings] = useState({
    appName: 'AdminHub',
    email: 'admin@example.com',
    language: 'English',
    timezone: 'UTC',
    emailNotifications: true,
    smsNotifications: false,
    securityAlerts: true,
    twoFactorAuth: true,
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? (e.target as HTMLInputElement).checked : value
    }))
  }

  const handleSave = () => {
    alert('Settings saved successfully!')
  }

  return (
    <div className="settings-page">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account and application preferences</p>
      </div>

      <div className="settings-container">
        {/* Profile Settings */}
        <div className="settings-section">
          <div className="section-header">
            <User size={24} />
            <h2>Profile Settings</h2>
          </div>
          <div className="form-group">
            <label>Application Name</label>
            <input
              type="text"
              name="appName"
              value={settings.appName}
              onChange={handleChange}
              placeholder="Enter application name"
            />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input
              type="email"
              name="email"
              value={settings.email}
              onChange={handleChange}
              placeholder="Enter email address"
            />
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Language</label>
              <select name="language" value={settings.language} onChange={handleChange}>
                <option>English</option>
                <option>Spanish</option>
                <option>French</option>
                <option>German</option>
              </select>
            </div>
            <div className="form-group">
              <label>Timezone</label>
              <select name="timezone" value={settings.timezone} onChange={handleChange}>
                <option>UTC</option>
                <option>EST</option>
                <option>CST</option>
                <option>PST</option>
              </select>
            </div>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="settings-section">
          <div className="section-header">
            <Bell size={24} />
            <h2>Notification Preferences</h2>
          </div>
          <div className="toggle-group">
            <div className="toggle-item">
              <div>
                <p>Email Notifications</p>
                <small>Receive email updates for important events</small>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="emailNotifications"
                  checked={settings.emailNotifications}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-item">
              <div>
                <p>SMS Notifications</p>
                <small>Receive SMS alerts for critical events</small>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="smsNotifications"
                  checked={settings.smsNotifications}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Security Settings */}
        <div className="settings-section">
          <div className="section-header">
            <Shield size={24} />
            <h2>Security Settings</h2>
          </div>
          <div className="toggle-group">
            <div className="toggle-item">
              <div>
                <p>Security Alerts</p>
                <small>Get notified of suspicious activities</small>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="securityAlerts"
                  checked={settings.securityAlerts}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
            <div className="toggle-item">
              <div>
                <p>Two-Factor Authentication</p>
                <small>Add an extra layer of security</small>
              </div>
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  name="twoFactorAuth"
                  checked={settings.twoFactorAuth}
                  onChange={handleChange}
                />
                <span className="slider"></span>
              </label>
            </div>
          </div>
          <button className="btn btn-secondary">
            <Lock size={18} />
            Change Password
          </button>
        </div>

        {/* Save Button */}
        <div className="settings-actions">
          <button className="btn btn-primary" onClick={handleSave}>
            <Save size={18} />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  )
}

export default Settings
