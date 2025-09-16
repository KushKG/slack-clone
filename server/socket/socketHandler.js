const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Message = require('../models/Message');
const Channel = require('../models/Channel');
const DirectMessage = require('../models/DirectMessage');

// Store active users
const activeUsers = new Map();

const socketHandler = (io) => {
  // Authentication middleware for socket connections
  io.use(async (socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      
      if (!token) {
        return next(new Error('Authentication error'));
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const user = await User.findById(decoded.userId).select('-password');
      
      if (!user) {
        return next(new Error('Authentication error'));
      }

      socket.userId = user._id.toString();
      socket.user = user;
      next();
    } catch (error) {
      next(new Error('Authentication error'));
    }
  });

  io.on('connection', (socket) => {
    console.log(`👤 User ${socket.user.username} connected`);

    // Add user to active users
    activeUsers.set(socket.userId, {
      socketId: socket.id,
      user: socket.user,
      status: 'online',
      lastSeen: new Date()
    });

    // Update user status
    User.findByIdAndUpdate(socket.userId, {
      status: 'online',
      lastSeen: new Date()
    }).exec();

    // Join user to their channels
    socket.on('join_channels', async () => {
      try {
        const user = await User.findById(socket.userId).populate('channels');
        if (user && user.channels) {
          user.channels.forEach(channel => {
            socket.join(`channel_${channel._id}`);
          });
        }
      } catch (error) {
        console.error('Error joining channels:', error);
      }
    });

    // Join a specific channel
    socket.on('join_channel', async (channelId) => {
      try {
        const channel = await Channel.findById(channelId);
        if (channel && channel.isMember(socket.userId)) {
          socket.join(`channel_${channelId}`);
          socket.emit('joined_channel', { channelId });
        }
      } catch (error) {
        console.error('Error joining channel:', error);
        socket.emit('error', { message: 'Failed to join channel' });
      }
    });

    // Leave a channel
    socket.on('leave_channel', (channelId) => {
      socket.leave(`channel_${channelId}`);
      socket.emit('left_channel', { channelId });
    });

    // Join direct message room
    socket.on('join_dm', async (dmId) => {
      try {
        const dm = await DirectMessage.findById(dmId);
        if (dm && dm.isParticipant(socket.userId)) {
          socket.join(`dm_${dmId}`);
          socket.emit('joined_dm', { dmId });
        }
      } catch (error) {
        console.error('Error joining DM:', error);
        socket.emit('error', { message: 'Failed to join direct message' });
      }
    });

    // Send message to channel
    socket.on('send_message', async (data) => {
      try {
        const { channelId, content, type = 'text', file } = data;

        if (!channelId || !content) {
          return socket.emit('error', { message: 'Channel ID and content are required' });
        }

        const channel = await Channel.findById(channelId);
        if (!channel || !channel.isMember(socket.userId)) {
          return socket.emit('error', { message: 'Channel not found or access denied' });
        }

        const message = new Message({
          content,
          sender: socket.userId,
          channel: channelId,
          type,
          file: file || undefined
        });

        await message.save();

        // Populate sender info
        await message.populate('sender', 'username avatar');

        // Update channel's last message
        channel.lastMessage = message._id;
        await channel.save();

        // Broadcast to channel
        io.to(`channel_${channelId}`).emit('new_message', {
          message,
          channelId
        });

        socket.emit('message_sent', { messageId: message._id });

      } catch (error) {
        console.error('Error sending message:', error);
        socket.emit('error', { message: 'Failed to send message' });
      }
    });

    // Send direct message
    socket.on('send_dm', async (data) => {
      try {
        const { recipientId, content, type = 'text', file } = data;

        if (!recipientId || !content) {
          return socket.emit('error', { message: 'Recipient ID and content are required' });
        }

        // Find or create DM
        const dm = await DirectMessage.findOrCreate(socket.userId, recipientId);

        const message = new Message({
          content,
          sender: socket.userId,
          directMessage: dm._id,
          type,
          file: file || undefined
        });

        await message.save();

        // Populate sender info
        await message.populate('sender', 'username avatar');

        // Update DM's last message
        dm.lastMessage = message._id;
        await dm.save();

        // Broadcast to DM participants
        io.to(`dm_${dm._id}`).emit('new_dm', {
          message,
          dmId: dm._id
        });

        // Notify recipient if they're not in the DM room
        const recipientSocket = Array.from(activeUsers.values())
          .find(user => user.user._id.toString() === recipientId);
        
        if (recipientSocket) {
          recipientSocket.socket.emit('new_dm_notification', {
            message,
            dmId: dm._id,
            sender: socket.user.username
          });
        }

        socket.emit('dm_sent', { messageId: message._id });

      } catch (error) {
        console.error('Error sending DM:', error);
        socket.emit('error', { message: 'Failed to send direct message' });
      }
    });

    // Typing indicators
    socket.on('typing_start', (data) => {
      const { channelId, dmId } = data;
      
      if (channelId) {
        socket.to(`channel_${channelId}`).emit('user_typing', {
          userId: socket.userId,
          username: socket.user.username,
          channelId
        });
      } else if (dmId) {
        socket.to(`dm_${dmId}`).emit('user_typing_dm', {
          userId: socket.userId,
          username: socket.user.username,
          dmId
        });
      }
    });

    socket.on('typing_stop', (data) => {
      const { channelId, dmId } = data;
      
      if (channelId) {
        socket.to(`channel_${channelId}`).emit('user_stopped_typing', {
          userId: socket.userId,
          channelId
        });
      } else if (dmId) {
        socket.to(`dm_${dmId}`).emit('user_stopped_typing_dm', {
          userId: socket.userId,
          dmId
        });
      }
    });

    // Handle disconnection
    socket.on('disconnect', async () => {
      console.log(`👤 User ${socket.user.username} disconnected`);

      // Remove from active users
      activeUsers.delete(socket.userId);

      // Update user status
      try {
        await User.findByIdAndUpdate(socket.userId, {
          status: 'offline',
          lastSeen: new Date()
        });
      } catch (error) {
        console.error('Error updating user status:', error);
      }

      // Notify others about user going offline
      socket.broadcast.emit('user_offline', {
        userId: socket.userId,
        username: socket.user.username
      });
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error('Socket error:', error);
    });
  });

  // Broadcast user status updates
  setInterval(() => {
    io.emit('active_users', Array.from(activeUsers.values()).map(user => ({
      id: user.user._id,
      username: user.user.username,
      status: user.status,
      lastSeen: user.lastSeen
    })));
  }, 30000); // Every 30 seconds
};

module.exports = socketHandler;
