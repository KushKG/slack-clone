import React, { useState, useEffect } from 'react';
import { X, Search } from 'lucide-react';
import axios from 'axios';

interface StartDMModalProps {
  onClose: () => void;
  onDMStarted: (dm: any) => void;
}

const StartDMModal: React.FC<StartDMModalProps> = ({ onClose, onDMStarted }) => {
  const [users, setUsers] = useState<any[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch users
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        const response = await axios.get('/users');
        setUsers(response.data.users);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleStartDM = async (userId: string) => {
    try {
      const response = await axios.post(`/users/${userId}/dm`);
      onDMStarted(response.data.dm);
      onClose();
    } catch (error: any) {
      setError(error.response?.data?.message || 'Failed to start direct message');
    }
  };

  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          <h2 style={{ margin: 0, color: '#2c3e50' }}>Start Direct Message</h2>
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

        {/* Search */}
        <div className="form-group">
          <div style={{ position: 'relative' }}>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
              placeholder="Search users..."
              style={{ paddingLeft: '40px' }}
            />
            <Search 
              size={20} 
              style={{
                position: 'absolute',
                left: '12px',
                top: '50%',
                transform: 'translateY(-50%)',
                color: '#7f8c8d'
              }} 
            />
          </div>
        </div>

        {/* Users List */}
        <div style={{ maxHeight: '300px', overflow: 'auto' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '20px' }}>
              <div className="spinner" style={{ margin: '0 auto' }}></div>
            </div>
          ) : (
            filteredUsers.map(user => (
              <button
                key={user._id}
                onClick={() => handleStartDM(user._id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  width: '100%',
                  padding: '12px',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  borderRadius: '8px',
                  textAlign: 'left',
                  marginBottom: '4px',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#f8f9fa';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div className="avatar avatar-sm" style={{ backgroundColor: '#4a90e2' }}>
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.username} />
                  ) : (
                    user.username.substring(0, 2).toUpperCase()
                  )}
                </div>
                <div>
                  <div style={{ fontWeight: '500', color: '#2c3e50' }}>
                    {user.username}
                  </div>
                  <div style={{ fontSize: '12px', color: '#7f8c8d' }}>
                    {user.email}
                  </div>
                </div>
              </button>
            ))
          )}
        </div>

        <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end', marginTop: '20px' }}>
          <button
            onClick={onClose}
            className="btn btn-secondary"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default StartDMModal;
