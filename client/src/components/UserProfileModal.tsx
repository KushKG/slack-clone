import React, { useState } from 'react';
import { X, Camera, Save } from 'lucide-react';
import axios from 'axios';

interface UserProfileModalProps {
  user: any;
  onClose: () => void;
  onProfileUpdate: (user: any) => void;
}

const UserProfileModal: React.FC<UserProfileModalProps> = ({ user, onClose, onProfileUpdate }) => {
  const [formData, setFormData] = useState({
    username: user?.username || '',
    avatar: user?.avatar || '',
    status: user?.status || 'online'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (error) setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const response = await axios.put('/users/profile', formData);
      onProfileUpdate(response.data.user);
      onClose();
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const getAvatarInitials = (username: string) => {
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0, 0, 0, 0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      padding: '20px'
    }}>
      <div className="card" style={{
        width: '100%',
        maxWidth: '500px',
        backgroundColor: 'white',
        position: 'relative'
      }}>
        {/* Header */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '20px',
          paddingBottom: '16px',
          borderBottom: '1px solid #e1e8ed'
        }}>
          <h2 style={{ margin: 0, color: '#2c3e50' }}>User Profile</h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '4px',
              color: '#7f8c8d'
            }}
          >
            <X size={20} />
          </button>
        </div>

        {error && (
          <div style={{ 
            backgroundColor: '#fee', 
            color: '#d0021b', 
            padding: '12px', 
            borderRadius: '8px', 
            marginBottom: '20px',
            fontSize: '14px'
          }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Avatar Section */}
          <div style={{ textAlign: 'center', marginBottom: '30px' }}>
            <div 
              className="avatar avatar-lg" 
              style={{ 
                margin: '0 auto 16px',
                backgroundColor: '#4a90e2',
                position: 'relative'
              }}
            >
              {formData.avatar ? (
                <img src={formData.avatar} alt={formData.username} />
              ) : (
                getAvatarInitials(formData.username)
              )}
            </div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px', margin: '0 auto' }}
            >
              <Camera size={16} />
              Change Avatar
            </button>
          </div>

          <div className="form-group">
            <label className="form-label">Username</label>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              className="form-input"
              placeholder="Enter your username"
              required
              disabled={loading}
              minLength={3}
              maxLength={20}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input
              type="email"
              value={user?.email || ''}
              className="form-input"
              disabled
              style={{ backgroundColor: '#f8f9fa', color: '#7f8c8d' }}
            />
            <small style={{ color: '#7f8c8d', fontSize: '12px' }}>
              Email cannot be changed
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Status</label>
            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="form-input"
              disabled={loading}
            >
              <option value="online">Online</option>
              <option value="away">Away</option>
              <option value="busy">Busy</option>
              <option value="offline">Offline</option>
            </select>
          </div>

          <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
            <button
              type="button"
              onClick={onClose}
              className="btn btn-secondary"
              disabled={loading}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading ? (
                <>
                  <div className="spinner" style={{ marginRight: '8px' }}></div>
                  Saving...
                </>
              ) : (
                <>
                  <Save size={16} style={{ marginRight: '6px' }} />
                  Save Changes
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserProfileModal;
