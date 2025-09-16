import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useSocket } from '../contexts/SocketContext';
import Sidebar from '../components/Sidebar';
import ChannelChat from '../components/ChannelChat';
import DirectMessageChat from '../components/DirectMessageChat';
import CreateChannelModal from '../components/CreateChannelModal';
import UserProfileModal from '../components/UserProfileModal';
import StartDMModal from '../components/StartDMModal';
import { Settings, Plus } from 'lucide-react';
import axios from 'axios';

interface MainAppProps {
  onLogout: () => void;
}

const MainApp: React.FC<MainAppProps> = ({ onLogout: handleAppLogout }) => {
  const { user, logout } = useAuth();
  const { isConnected } = useSocket();
  
  const [channels, setChannels] = useState<any[]>([]);
  const [directMessages, setDirectMessages] = useState<any[]>([]);
  const [users, setUsers] = useState<any[]>([]);
  const [selectedChannel, setSelectedChannel] = useState<string | null>(null);
  const [selectedDM, setSelectedDM] = useState<string | null>(null);
  const [showCreateChannel, setShowCreateChannel] = useState(false);
  const [showStartDM, setShowStartDM] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [loading, setLoading] = useState(true);

  // Fetch initial data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [channelsRes, dmsRes, usersRes] = await Promise.all([
          axios.get('/channels'),
          axios.get('/users/dms'),
          axios.get('/users')
        ]);

        setChannels(channelsRes.data.channels);
        setDirectMessages(dmsRes.data.dms);
        setUsers(usersRes.data.users);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleLogout = async () => {
    await logout();
    handleAppLogout();
  };

  const handleChannelSelect = (channelId: string) => {
    setSelectedChannel(channelId);
    setSelectedDM(null);
  };

  const handleDMSelect = (dmId: string) => {
    setSelectedDM(dmId);
    setSelectedChannel(null);
  };

  const handleChannelCreated = (newChannel: any) => {
    setChannels(prev => [newChannel, ...prev]);
    setSelectedChannel(newChannel._id);
    setShowCreateChannel(false);
  };

  const handleDMStarted = (newDM: any) => {
    setDirectMessages(prev => [newDM, ...prev]);
    setSelectedDM(newDM._id);
    setShowStartDM(false);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        alignItems: 'center', 
        height: '100vh' 
      }}>
        <div className="spinner" style={{ width: '40px', height: '40px' }}></div>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      height: '100vh', 
      backgroundColor: '#f8f9fa' 
    }}>
      {/* Sidebar */}
      <Sidebar
        channels={channels}
        directMessages={directMessages}
        users={users}
        selectedChannel={selectedChannel}
        selectedDM={selectedDM}
        onChannelSelect={handleChannelSelect}
        onDMSelect={handleDMSelect}
        onCreateChannel={() => setShowCreateChannel(true)}
        onStartDM={() => setShowStartDM(true)}
        onProfileClick={() => setShowProfile(true)}
        onLogout={handleLogout}
      />

      {/* Main Content */}
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        backgroundColor: 'white'
      }}>
        {/* Header */}
        <header style={{ 
          padding: '16px 24px', 
          borderBottom: '1px solid #e1e8ed',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          backgroundColor: 'white'
        }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <h2 style={{ margin: 0, color: '#2c3e50' }}>
              {selectedChannel ? 
                `# ${channels.find(c => c._id === selectedChannel)?.name}` :
                selectedDM ? 
                  `@ ${directMessages.find(dm => dm._id === selectedDM)?.participants
                    .find((p: any) => p._id !== user?.id)?.username}` :
                  'Slack Clone'
              }
            </h2>
            {isConnected && (
              <div style={{ 
                marginLeft: '12px', 
                width: '8px', 
                height: '8px', 
                backgroundColor: '#7ed321', 
                borderRadius: '50%' 
              }} />
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button
              onClick={() => setShowCreateChannel(true)}
              className="btn btn-secondary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Plus size={16} />
              Add Channel
            </button>
            
            <button
              onClick={() => setShowProfile(true)}
              className="btn btn-secondary btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Settings size={16} />
              Settings
            </button>
          </div>
        </header>

        {/* Chat Area */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          {selectedChannel ? (
            <ChannelChat 
              channelId={selectedChannel} 
              onChannelUpdate={(updatedChannel) => {
                setChannels(prev => prev.map(c => 
                  c._id === updatedChannel._id ? updatedChannel : c
                ));
              }}
            />
          ) : selectedDM ? (
            <DirectMessageChat 
              dmId={selectedDM}
              onDMUpdate={(updatedDM) => {
                setDirectMessages(prev => prev.map(dm => 
                  dm._id === updatedDM._id ? updatedDM : dm
                ));
              }}
            />
          ) : (
            <div style={{ 
              flex: 1, 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              flexDirection: 'column',
              color: '#7f8c8d'
            }}>
              <h3>Welcome to Slack Clone!</h3>
              <p>Select a channel or start a direct message to begin chatting.</p>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showCreateChannel && (
        <CreateChannelModal
          onClose={() => setShowCreateChannel(false)}
          onChannelCreated={handleChannelCreated}
        />
      )}

      {showStartDM && (
        <StartDMModal
          onClose={() => setShowStartDM(false)}
          onDMStarted={handleDMStarted}
        />
      )}

      {showProfile && (
        <UserProfileModal
          user={user}
          onClose={() => setShowProfile(false)}
          onProfileUpdate={(updatedUser) => {
            // Update user in context if needed
            console.log('Profile updated:', updatedUser);
          }}
        />
      )}
    </div>
  );
};

export default MainApp;
