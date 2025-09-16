const express = require('express');
const { body, validationResult } = require('express-validator');
const Message = require('../models/Message');
const Channel = require('../models/Channel');
const DirectMessage = require('../models/DirectMessage');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get messages for a channel
router.get('/channel/:channelId', authenticateToken, async (req, res) => {
  try {
    const { channelId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Check if user has access to channel
    const channel = await Channel.findById(channelId);
    if (!channel || !channel.isMember(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const messages = await Message.find({ channel: channelId })
      .populate('sender', 'username avatar')
      .populate('replyTo')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    res.json({ 
      messages: messages.reverse(),
      hasMore: messages.length === limit
    });

  } catch (error) {
    console.error('Error fetching channel messages:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get messages for a direct message
router.get('/dm/:dmId', authenticateToken, async (req, res) => {
  try {
    const { dmId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    // Check if user has access to DM
    const dm = await DirectMessage.findById(dmId);
    if (!dm || !dm.isParticipant(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const messages = await Message.find({ directMessage: dmId })
      .populate('sender', 'username avatar')
      .populate('replyTo')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    res.json({ 
      messages: messages.reverse(),
      hasMore: messages.length === limit
    });

  } catch (error) {
    console.error('Error fetching DM messages:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Send message to channel
router.post('/channel/:channelId', authenticateToken, [
  body('content')
    .notEmpty()
    .withMessage('Message content is required')
    .isLength({ max: 2000 })
    .withMessage('Message must be less than 2000 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { channelId } = req.params;
    const { content, type = 'text', file, replyTo } = req.body;

    // Check if user has access to channel
    const channel = await Channel.findById(channelId);
    if (!channel || !channel.isMember(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const message = new Message({
      content,
      sender: req.user._id,
      channel: channelId,
      type,
      file: file || undefined,
      replyTo: replyTo || undefined
    });

    await message.save();

    // Update channel's last message
    channel.lastMessage = message._id;
    await channel.save();

    // Populate sender info
    await message.populate('sender', 'username avatar');
    if (replyTo) {
      await message.populate('replyTo');
    }

    res.status(201).json({
      message: 'Message sent successfully',
      messageData: message
    });

  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Send direct message
router.post('/dm', authenticateToken, [
  body('recipientId')
    .notEmpty()
    .withMessage('Recipient ID is required'),
  body('content')
    .notEmpty()
    .withMessage('Message content is required')
    .isLength({ max: 2000 })
    .withMessage('Message must be less than 2000 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { recipientId, content, type = 'text', file, replyTo } = req.body;

    // Check if recipient exists
    const recipient = await require('../models/User').findById(recipientId);
    if (!recipient) {
      return res.status(404).json({ message: 'Recipient not found' });
    }

    // Find or create DM
    const dm = await DirectMessage.findOrCreate(req.user._id, recipientId);

    const message = new Message({
      content,
      sender: req.user._id,
      directMessage: dm._id,
      type,
      file: file || undefined,
      replyTo: replyTo || undefined
    });

    await message.save();

    // Update DM's last message
    dm.lastMessage = message._id;
    await dm.save();

    // Populate sender info
    await message.populate('sender', 'username avatar');
    if (replyTo) {
      await message.populate('replyTo');
    }

    res.status(201).json({
      message: 'Direct message sent successfully',
      messageData: message,
      dmId: dm._id
    });

  } catch (error) {
    console.error('Error sending direct message:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Edit message
router.put('/:messageId', authenticateToken, [
  body('content')
    .notEmpty()
    .withMessage('Message content is required')
    .isLength({ max: 2000 })
    .withMessage('Message must be less than 2000 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { messageId } = req.params;
    const { content } = req.body;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Check if user is the sender
    if (message.sender.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Can only edit your own messages' });
    }

    // Update message
    message.content = content;
    message.edited = true;
    message.editedAt = new Date();
    await message.save();

    // Populate sender info
    await message.populate('sender', 'username avatar');

    res.json({
      message: 'Message updated successfully',
      messageData: message
    });

  } catch (error) {
    console.error('Error editing message:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete message
router.delete('/:messageId', authenticateToken, async (req, res) => {
  try {
    const { messageId } = req.params;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Check if user is the sender
    if (message.sender.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Can only delete your own messages' });
    }

    // Soft delete - replace content
    message.content = '[Message deleted]';
    message.type = 'system';
    await message.save();

    res.json({ message: 'Message deleted successfully' });

  } catch (error) {
    console.error('Error deleting message:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add reaction to message
router.post('/:messageId/reactions', authenticateToken, [
  body('emoji')
    .notEmpty()
    .withMessage('Emoji is required')
    .isLength({ max: 10 })
    .withMessage('Emoji must be less than 10 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { messageId } = req.params;
    const { emoji } = req.body;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Check if user has access to the message
    let hasAccess = false;
    
    if (message.channel) {
      const channel = await Channel.findById(message.channel);
      hasAccess = channel && channel.isMember(req.user._id);
    } else if (message.directMessage) {
      const dm = await DirectMessage.findById(message.directMessage);
      hasAccess = dm && dm.isParticipant(req.user._id);
    }

    if (!hasAccess) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await message.addReaction(emoji, req.user._id);
    await message.populate('sender', 'username avatar');

    res.json({
      message: 'Reaction added successfully',
      messageData: message
    });

  } catch (error) {
    console.error('Error adding reaction:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove reaction from message
router.delete('/:messageId/reactions/:emoji', authenticateToken, async (req, res) => {
  try {
    const { messageId, emoji } = req.params;

    const message = await Message.findById(messageId);
    if (!message) {
      return res.status(404).json({ message: 'Message not found' });
    }

    // Check if user has access to the message
    let hasAccess = false;
    
    if (message.channel) {
      const channel = await Channel.findById(message.channel);
      hasAccess = channel && channel.isMember(req.user._id);
    } else if (message.directMessage) {
      const dm = await DirectMessage.findById(message.directMessage);
      hasAccess = dm && dm.isParticipant(req.user._id);
    }

    if (!hasAccess) {
      return res.status(403).json({ message: 'Access denied' });
    }

    await message.removeReaction(emoji, req.user._id);
    await message.populate('sender', 'username avatar');

    res.json({
      message: 'Reaction removed successfully',
      messageData: message
    });

  } catch (error) {
    console.error('Error removing reaction:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
