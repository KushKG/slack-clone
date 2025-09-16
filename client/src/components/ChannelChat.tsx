import React, { useState, useEffect, useRef } from 'react';
import { useSocket } from '../contexts/SocketContext';
import { useAuth } from '../contexts/AuthContext';
import { Send, Paperclip, Smile } from 'lucide-react';
import axios from 'axios';

interface ChannelChatProps {
  channelId: string | null;
  onChannelUpdate: (channel: any) => void;
}

const ChannelChat: React.FC<ChannelChatProps> = ({ channelId, onChannelUpdate }) => {
  const { sendMessage, startTyping, stopTyping, typingUsers, joinChannel, leaveChannel, messages, setMessages } = useSocket();
  const { user } = useAuth();
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);
  const [channel, setChannel] = useState<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activeChannelId = channelId;

  // Filter messages for current channel
  const channelMessages = messages.filter(msg => msg.channel === activeChannelId);

  // Fetch channel data and messages
  useEffect(() => {
    if (!activeChannelId) return;

    const fetchChannelData = async () => {
      try {
        setLoading(true);
        const [channelRes, messagesRes] = await Promise.all([
          axios.get(`/channels/${activeChannelId}`),
          axios.get(`/messages/channel/${activeChannelId}`)
        ]);

        setChannel(channelRes.data.channel);
        setMessages(messagesRes.data.messages);
        onChannelUpdate(channelRes.data.channel);

        // Join the channel
        joinChannel(activeChannelId);
      } catch (error) {
        console.error('Error fetching channel data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchChannelData();

    return () => {
      if (activeChannelId) {
        leaveChannel(activeChannelId);
      }
    };
  }, [activeChannelId]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    scrollToBottom();
  }, [channelMessages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !activeChannelId || sending) return;

    setSending(true);
    try {
      sendMessage(activeChannelId, newMessage.trim());
      setNewMessage('');
      
      // Stop typing indicator
      stopTyping(activeChannelId);
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    } catch (error) {
      console.error('Error sending message:', error);
    } finally {
      setSending(false);
    }
  };

  const handleTyping = (e: React.ChangeEvent<HTMLInputElement>) => {
    setNewMessage(e.target.value);

    if (activeChannelId) {
      startTyping(activeChannelId);

      // Clear existing timeout
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }

      // Set new timeout to stop typing
      typingTimeoutRef.current = setTimeout(() => {
        stopTyping(activeChannelId);
      }, 3000);
    }
  };

  const getAvatarInitials = (username: string) => {
    return username.substring(0, 2).toUpperCase();
  };

  const formatTime = (timestamp: string) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  if (loading) {
    return (
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center' 
      }}>
        <div className="spinner" style={{ width: '40px', height: '40px' }}></div>
      </div>
    );
  }

  if (!channel) {
    return (
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        color: '#7f8c8d'
      }}>
        <p>Channel not found</p>
      </div>
    );
  }

  return (
    <div style={{ 
      flex: 1, 
      display: 'flex', 
      flexDirection: 'column',
      height: '100%'
    }}>
      {/* Channel Header */}
      <div style={{
        padding: '16px 24px',
        borderBottom: '1px solid #e1e8ed',
        backgroundColor: 'white'
      }}>
        <h3 style={{ margin: 0, color: '#2c3e50' }}>
          #{channel.name}
        </h3>
        {channel.description && (
          <p style={{ 
            margin: '4px 0 0 0', 
            color: '#7f8c8d', 
            fontSize: '14px' 
          }}>
            {channel.description}
          </p>
        )}
        <div style={{ 
          marginTop: '8px', 
          fontSize: '12px', 
          color: '#7f8c8d' 
        }}>
          {channel.memberCount} member{channel.memberCount !== 1 ? 's' : ''}
        </div>
      </div>

      {/* Messages */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        padding: '16px 24px',
        backgroundColor: '#f8f9fa'
      }}>
        {channelMessages.length === 0 ? (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            height: '100%',
            color: '#7f8c8d',
            flexDirection: 'column'
          }}>
            <h4>Welcome to #{channel.name}!</h4>
            <p>This is the beginning of your conversation.</p>
          </div>
        ) : (
          channelMessages.map((message) => {
            const isOwnMessage = message.sender._id === user?.id;
            
            return (
              <div key={message._id} style={{
                display: 'flex',
                marginBottom: '16px',
                padding: '8px 0',
                justifyContent: isOwnMessage ? 'flex-end' : 'flex-start'
              }}>
                {!isOwnMessage && (
                  <div className="avatar avatar-sm" style={{ marginRight: '12px' }}>
                    {message.sender.avatar ? (
                      <img src={message.sender.avatar} alt={message.sender.username} />
                    ) : (
                      getAvatarInitials(message.sender.username)
                    )}
                  </div>
                )}
                
                <div style={{ 
                  flex: isOwnMessage ? 'none' : 1,
                  maxWidth: '70%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isOwnMessage ? 'flex-end' : 'flex-start'
                }}>
                  {!isOwnMessage && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      marginBottom: '4px'
                    }}>
                      <span style={{
                        fontWeight: '600',
                        color: '#2c3e50',
                        fontSize: '14px',
                        marginRight: '8px'
                      }}>
                        {message.sender.username}
                      </span>
                      <span style={{
                        fontSize: '12px',
                        color: '#7f8c8d'
                      }}>
                        {formatTime(message.createdAt)}
                      </span>
                      {message.edited && (
                        <span style={{
                          fontSize: '12px',
                          color: '#7f8c8d',
                          marginLeft: '8px',
                          fontStyle: 'italic'
                        }}>
                          (edited)
                        </span>
                      )}
                    </div>
                  )}
                  
                  <div style={{
                    backgroundColor: isOwnMessage ? '#007bff' : '#ffffff',
                    color: isOwnMessage ? '#ffffff' : '#2c3e50',
                    fontSize: '14px',
                    lineHeight: '1.4',
                    wordBreak: 'break-word',
                    padding: '8px 12px',
                    borderRadius: '18px',
                    border: isOwnMessage ? 'none' : '1px solid #e1e5e9',
                    boxShadow: isOwnMessage ? '0 1px 2px rgba(0,0,0,0.1)' : 'none'
                  }}>
                    {message.content}
                  </div>

                  {message.file && (
                    <div style={{
                      marginTop: '8px',
                      padding: '8px',
                      backgroundColor: isOwnMessage ? 'rgba(255,255,255,0.2)' : '#e1e8ed',
                      borderRadius: '8px',
                      fontSize: '14px',
                      color: isOwnMessage ? '#ffffff' : '#2c3e50'
                    }}>
                      📎 {message.file.originalName}
                      <a 
                        href={message.file.url} 
                        download
                        style={{ 
                          marginLeft: '8px', 
                          color: isOwnMessage ? '#ffffff' : '#4a90e2',
                          textDecoration: 'none'
                        }}
                      >
                        Download
                      </a>
                    </div>
                  )}

                  {message.reactions && message.reactions.length > 0 && (
                    <div style={{ marginTop: '8px', display: 'flex', gap: '8px' }}>
                      {message.reactions.map((reaction: any, index: number) => (
                        <button
                          key={index}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '4px',
                            padding: '4px 8px',
                            backgroundColor: isOwnMessage ? 'rgba(255,255,255,0.2)' : '#e1e8ed',
                            border: 'none',
                            borderRadius: '12px',
                            fontSize: '12px',
                            cursor: 'pointer',
                            color: isOwnMessage ? '#ffffff' : '#2c3e50'
                          }}
                        >
                          {reaction.emoji} {reaction.users.length}
                        </button>
                      ))}
                    </div>
                  )}
                  
                  {isOwnMessage && (
                    <div style={{
                      display: 'flex',
                      alignItems: 'baseline',
                      marginTop: '4px'
                    }}>
                      <span style={{
                        fontSize: '12px',
                        color: '#7f8c8d'
                      }}>
                        {formatTime(message.createdAt)}
                      </span>
                      {message.edited && (
                        <span style={{
                          fontSize: '12px',
                          color: '#7f8c8d',
                          marginLeft: '8px',
                          fontStyle: 'italic'
                        }}>
                          (edited)
                        </span>
                      )}
                    </div>
                  )}
                </div>
                
                {isOwnMessage && (
                  <div className="avatar avatar-sm" style={{ marginLeft: '12px' }}>
                    {message.sender.avatar ? (
                      <img src={message.sender.avatar} alt={message.sender.username} />
                    ) : (
                      getAvatarInitials(message.sender.username)
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}

        {/* Typing Indicator */}
        {typingUsers.length > 0 && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            marginBottom: '16px',
            color: '#7f8c8d',
            fontSize: '14px',
            fontStyle: 'italic'
          }}>
            <div className="spinner" style={{ 
              width: '16px', 
              height: '16px', 
              marginRight: '8px' 
            }}></div>
            {typingUsers.length === 1 ? (
              `${typingUsers[0].username} is typing...`
            ) : (
              `${typingUsers.map(u => u.username).join(', ')} are typing...`
            )}
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div style={{
        padding: '16px 24px',
        borderTop: '1px solid #e1e8ed',
        backgroundColor: 'white'
      }}>
        <form onSubmit={handleSendMessage} style={{ display: 'flex', gap: '12px' }}>
          <div style={{ flex: 1, position: 'relative' }}>
            <input
              type="text"
              value={newMessage}
              onChange={handleTyping}
              onKeyPress={(e) => {
                if (e.key === 'Enter' && !e.shiftKey) {
                  e.preventDefault();
                  handleSendMessage(e);
                }
              }}
              placeholder={`Message #${channel.name}`}
              className="form-input"
              style={{ paddingRight: '40px' }}
              disabled={sending}
            />
            <button

              type="button"
              style={{
                position: 'absolute',
                right: '8px',
                top: '50%',
                transform: 'translateY(-50%)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                color: '#7f8c8d'
              }}
            >
              <Paperclip size={20} />
            </button>
          </div>
          
          <button
            type="button"
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#7f8c8d',
              padding: '8px'
            }}
          >
            <Smile size={20} />
          </button>
          
          <button
            type="submit"
            className="btn btn-primary"
            disabled={!newMessage.trim() || sending}
            style={{ display: 'flex', alignItems: 'center', gap: '6px' }}
          >
            {sending ? (
              <div className="spinner" style={{ width: '16px', height: '16px' }}></div>
            ) : (
              <Send size={16} />
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChannelChat;
