import React, { useState } from 'react';
import { X } from 'lucide-react';
import axios from 'axios';

interface CreateChannelModalProps {
  onClose: () => void;
  onChannelCreated: (channel: any) => void;
}

const CreateChannelModal: React.FC<CreateChannelModalProps> = ({ onClose, onChannelCreated }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: 'public'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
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
      const response = await axios.post('/channels', formData);
      onChannelCreated(response.data.channel);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create channel');
    } finally {
      setLoading(false);
    }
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
          <h2 style={{ margin: 0, color: '#2c3e50' }}>Create Channel</h2>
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
          <div className="form-group">
            <label className="form-label">Channel Name *</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              className="form-input"
              placeholder="e.g. project-updates"
              required
              disabled={loading}
              pattern="[a-z0-9-_]+"
              title="Channel name can only contain lowercase letters, numbers, hyphens, and underscores"
            />
            <small style={{ color: '#7f8c8d', fontSize: '12px' }}>
              Lowercase letters, numbers, hyphens, and underscores only
            </small>
          </div>

          <div className="form-group">
            <label className="form-label">Description (optional)</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="form-input form-textarea"
              placeholder="What's this channel about?"
              disabled={loading}
              rows={3}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Privacy</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="type"
                  value="public"
                  checked={formData.type === 'public'}
                  onChange={handleChange}
                  disabled={loading}
                  style={{ marginRight: '8px' }}
                />
                <div>
                  <div style={{ fontWeight: '500' }}>Public</div>
                  <div style={{ fontSize: '12px', color: '#7f8c8d' }}>
                    Anyone can join and see this channel
                  </div>
                </div>
              </label>
              
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="type"
                  value="private"
                  checked={formData.type === 'private'}
                  onChange={handleChange}
                  disabled={loading}
                  style={{ marginRight: '8px' }}
                />
                <div>
                  <div style={{ fontWeight: '500' }}>Private</div>
                  <div style={{ fontSize: '12px', color: '#7f8c8d' }}>
                    Only invited members can join this channel
                  </div>
                </div>
              </label>
            </div>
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
              disabled={loading || !formData.name.trim()}
            >
              {loading ? (
                <>
                  <div className="spinner" style={{ marginRight: '8px' }}></div>
                  Creating...
                </>
              ) : (
                'Create Channel'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateChannelModal;
