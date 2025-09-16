import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { io, Socket } from 'socket.io-client';
import { useAuth } from './AuthContext';

// Types
interface Message {
  _id: string;
  content: string;
  sender: {
    _id: string;
    username: string;
    avatar?: string;
  };
  channel?: string;
  directMessage?: string;
  type: 'text' | 'file' | 'image' | 'system';
  file?: {
    filename: string;
    originalName: string;
    mimetype: string;
    size: number;
    url: string;
  };
  reactions: Array<{
    emoji: string;
    users: string[];
  }>;
  edited: boolean;
  editedAt?: string;
  createdAt: string;
  updatedAt: string;
}

interface TypingUser {
  userId: string;
  username: string;
}

interface SocketContextType {
  socket: Socket | null;
  isConnected: boolean;
  joinChannel: (channelId: string) => void;
  leaveChannel: (channelId: string) => void;
  joinDM: (dmId: string) => void;
  sendMessage: (channelId: string, content: string, type?: string, file?: any) => void;
  sendDM: (recipientId: string, content: string, type?: string, file?: any) => void;
  startTyping: (channelId?: string, dmId?: string) => void;
  stopTyping: (channelId?: string, dmId?: string) => void;
  typingUsers: TypingUser[];
  messages: Message[];
  setMessages: (messages: Message[]) => void;
}

// Create context
const SocketContext = createContext<SocketContextType | undefined>(undefined);

// Socket provider component
export const SocketProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { token, user } = useAuth();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [typingUsers, setTypingUsers] = useState<TypingUser[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  // Initialize socket connection
  useEffect(() => {
    if (token && user) {
      const newSocket = io(process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000', {
        auth: {
          token: token
        }
      });

      newSocket.on('connect', () => {
        console.log('Connected to server');
        setIsConnected(true);
      });

      newSocket.on('disconnect', () => {
        console.log('Disconnected from server');
        setIsConnected(false);
      });

      newSocket.on('connect_error', (error) => {
        console.error('Connection error:', error);
        setIsConnected(false);
      });

      // Message events
      newSocket.on('new_message', (data: { message: Message; channelId: string }) => {
        console.log('New message received:', data);
        setMessages(prev => [...prev, data.message]);
      });

      newSocket.on('new_dm', (data: { message: Message; dmId: string }) => {
        console.log('New DM received:', data);
        setMessages(prev => [...prev, data.message]);
      });

      // Typing events
      newSocket.on('user_typing', (data: TypingUser & { channelId: string }) => {
        setTypingUsers(prev => {
          const filtered = prev.filter(u => u.userId !== data.userId);
          return [...filtered, { userId: data.userId, username: data.username }];
        });
      });

      newSocket.on('user_stopped_typing', (data: { userId: string; channelId: string }) => {
        setTypingUsers(prev => prev.filter(u => u.userId !== data.userId));
      });

      newSocket.on('user_typing_dm', (data: TypingUser & { dmId: string }) => {
        setTypingUsers(prev => {
          const filtered = prev.filter(u => u.userId !== data.userId);
          return [...filtered, { userId: data.userId, username: data.username }];
        });
      });

      newSocket.on('user_stopped_typing_dm', (data: { userId: string; dmId: string }) => {
        setTypingUsers(prev => prev.filter(u => u.userId !== data.userId));
      });

      // Notification events
      newSocket.on('new_dm_notification', (data: { message: Message; dmId: string; sender: string }) => {
        console.log('New DM notification:', data);
        // You can add notification logic here
      });

      setSocket(newSocket);

      return () => {
        newSocket.close();
      };
    } else {
      if (socket) {
        socket.close();
        setSocket(null);
        setIsConnected(false);
      }
    }
  }, [token, user]);

  const joinChannel = (channelId: string) => {
    if (socket) {
      socket.emit('join_channel', channelId);
    }
  };

  const leaveChannel = (channelId: string) => {
    if (socket) {
      socket.emit('leave_channel', channelId);
    }
  };

  const joinDM = (dmId: string) => {
    if (socket) {
      socket.emit('join_dm', dmId);
    }
  };

  const sendMessage = (channelId: string, content: string, type: string = 'text', file?: any) => {
    if (socket) {
      socket.emit('send_message', {
        channelId,
        content,
        type,
        file
      });
    }
  };

  const sendDM = (recipientId: string, content: string, type: string = 'text', file?: any) => {
    if (socket) {
      socket.emit('send_dm', {
        recipientId,
        content,
        type,
        file
      });
    }
  };

  const startTyping = (channelId?: string, dmId?: string) => {
    if (socket) {
      socket.emit('typing_start', { channelId, dmId });
    }
  };

  const stopTyping = (channelId?: string, dmId?: string) => {
    if (socket) {
      socket.emit('typing_stop', { channelId, dmId });
    }
  };

  const value: SocketContextType = {
    socket,
    isConnected,
    joinChannel,
    leaveChannel,
    joinDM,
    sendMessage,
    sendDM,
    startTyping,
    stopTyping,
    typingUsers,
    messages,
    setMessages
  };

  return (
    <SocketContext.Provider value={value}>
      {children}
    </SocketContext.Provider>
  );
};

// Custom hook to use socket context
export const useSocket = (): SocketContextType => {
  const context = useContext(SocketContext);
  if (context === undefined) {
    throw new Error('useSocket must be used within a SocketProvider');
  }
  return context;
};
