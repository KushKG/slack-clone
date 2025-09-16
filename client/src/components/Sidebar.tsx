import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Hash, MessageCircle, Plus, LogOut, Settings, Users } from 'lucide-react';

interface SidebarProps {
  channels: any[];
  directMessages: any[];
  users: any[];
  selectedChannel: string | null;
  selectedDM: string | null;
  onChannelSelect: (channelId: string) => void;
  onDMSelect: (dmId: string) => void;
  onCreateChannel: () => void;
  onStartDM: () => void;
  onProfileClick: () => void;
  onLogout: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({
  channels,
  directMessages,
  users,
  selectedChannel,
  selectedDM,
  onChannelSelect,
  onDMSelect,
  onCreateChannel,
  onStartDM,
  onProfileClick,
  onLogout
}) => {
  const { user } = useAuth();
  const [showChannels, setShowChannels] = useState(true);
  const [showDMs, setShowDMs] = useState(true);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return '#7ed321';
      case 'away': return '#f5a623';
      case 'busy': return '#d0021b';
      default: return '#7f8c8d';
    }
  };

  const getAvatarInitials = (username: string) => {
    return username.substring(0, 2).toUpperCase();
  };

  return (
    <div style={{
      width: '260px',
      backgroundColor: '#2c3e50',
      color: 'white',
      display: 'flex',
      flexDirection: 'column',
      height: '100vh',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{
        padding: '20px',
        borderBottom: '1px solid #34495e',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <h1 style={{ margin: 0, fontSize: '18px', fontWeight: '600' }}>
          🚀 Slack Clone
        </h1>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button
            onClick={onProfileClick}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '4px'
            }}
          >
            <Settings size={16} />
          </button>
          <button
            onClick={onLogout}
            style={{
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              padding: '4px',
              borderRadius: '4px'
            }}
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>

      {/* User Info */}
      <div style={{
        padding: '16px 20px',
        borderBottom: '1px solid #34495e',
        display: 'flex',
        alignItems: 'center',
        gap: '12px'
      }}>
        <div className="avatar avatar-sm" style={{ backgroundColor: '#4a90e2' }}>
          {user?.avatar ? (
            <img src={user.avatar} alt={user.username} />
          ) : (
            getAvatarInitials(user?.username || 'U')
          )}
        </div>
        <div>
          <div style={{ fontWeight: '500', fontSize: '14px' }}>
            {user?.username}
          </div>
          <div style={{ 
            fontSize: '12px', 
            color: '#bdc3c7',
            display: 'flex',
            alignItems: 'center',
            gap: '4px'
          }}>
            <div 
              style={{ 
                width: '6px', 
                height: '6px', 
                backgroundColor: getStatusColor(user?.status || 'offline'),
                borderRadius: '50%' 
              }} 
            />
            {user?.status || 'offline'}
          </div>
        </div>
      </div>

      {/* Channels Section */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        <div style={{ padding: '16px 20px 8px' }}>
          <button
            onClick={() => setShowChannels(!showChannels)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Hash size={16} />
              Channels
            </span>
            <span style={{ fontSize: '12px' }}>
              {showChannels ? '−' : '+'}
            </span>
          </button>
        </div>

        {showChannels && (
          <div style={{ padding: '0 20px 16px' }}>
            <button
              onClick={onCreateChannel}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                width: '100%',
                padding: '8px 12px',
                background: 'none',
                border: 'none',
                color: '#bdc3c7',
                cursor: 'pointer',
                borderRadius: '4px',
                fontSize: '14px',
                marginBottom: '8px'
              }}
            >
              <Plus size={14} />
              Add Channel
            </button>

            {channels.map(channel => (
              <button
                key={channel._id}
                onClick={() => onChannelSelect(channel._id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  width: '100%',
                  padding: '8px 12px',
                  background: selectedChannel === channel._id ? '#34495e' : 'none',
                  border: 'none',
                  color: selectedChannel === channel._id ? 'white' : '#bdc3c7',
                  cursor: 'pointer',
                  borderRadius: '4px',
                  fontSize: '14px',
                  marginBottom: '2px',
                  textAlign: 'left'
                }}
              >
                <Hash size={14} />
                {channel.name}
                {channel.type === 'private' && (
                  <span style={{ fontSize: '10px', marginLeft: 'auto' }}>🔒</span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* Direct Messages Section */}
        <div style={{ padding: '16px 20px 8px' }}>
          <button
            onClick={() => setShowDMs(!showDMs)}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              background: 'none',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '14px',
              fontWeight: '500'
            }}
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <MessageCircle size={16} />
              Direct Messages
            </span>
            <span style={{ fontSize: '12px' }}>
              {showDMs ? '−' : '+'}
            </span>
          </button>
        </div>

        {showDMs && (
          <div style={{ padding: '0 20px 16px' }}>
            <button
              onClick={onStartDM}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                width: '100%',
                padding: '8px 12px',
                background: 'none',
                border: 'none',
                color: '#bdc3c7',
                cursor: 'pointer',
                borderRadius: '4px',
                fontSize: '14px',
                marginBottom: '8px'
              }}
            >
              <Users size={14} />
              Start Direct Message
            </button>

            {directMessages.map(dm => {
              const otherUser = dm.participants.find((p: any) => {
                const participantId = p._id?.toString();
                const currentUserId = user?.id?.toString();
                return participantId && currentUserId && participantId !== currentUserId;
              });
              return (
                <button
                  key={dm._id}
                  onClick={() => onDMSelect(dm._id)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    width: '100%',
                    padding: '8px 12px',
                    background: selectedDM === dm._id ? '#34495e' : 'none',
                    border: 'none',
                    color: selectedDM === dm._id ? 'white' : '#bdc3c7',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    fontSize: '14px',
                    marginBottom: '2px',
                    textAlign: 'left'
                  }}
                >
                  <div style={{ position: 'relative' }}>
                    <div 
                      className="avatar avatar-sm" 
                      style={{ 
                        backgroundColor: '#4a90e2',
                        width: '20px',
                        height: '20px',
                        fontSize: '10px'
                      }}
                    >
                      {otherUser?.avatar ? (
                        <img src={otherUser.avatar} alt={otherUser.username} />
                      ) : (
                        getAvatarInitials(otherUser?.username || 'U')
                      )}
                    </div>
                    <div 
                      style={{ 
                        position: 'absolute',
                        bottom: '-2px',
                        right: '-2px',
                        width: '8px',
                        height: '8px',
                        backgroundColor: getStatusColor(otherUser?.status || 'offline'),
                        borderRadius: '50%',
                        border: '2px solid #2c3e50'
                      }} 
                    />
                  </div>
                  {otherUser?.username}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        padding: '16px 20px',
        borderTop: '1px solid #34495e',
        fontSize: '12px',
        color: '#7f8c8d',
        textAlign: 'center'
      }}>
        Slack Clone v1.0
      </div>
    </div>
  );
};

export default Sidebar;
