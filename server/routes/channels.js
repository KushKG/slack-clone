const express = require('express');
const { body, validationResult } = require('express-validator');
const Channel = require('../models/Channel');
const User = require('../models/User');

const router = express.Router();

// Get all channels for user
router.get('/', async (req, res) => {
  try {
    const channels = await Channel.find({
      'members.user': req.user._id
    })
    .populate('createdBy', 'username avatar')
    .populate('lastMessage')
    .populate('members.user', 'username avatar status')
    .sort({ updatedAt: -1 });

    res.json({ channels });
  } catch (error) {
    console.error('Error fetching channels:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get public channels (for discovery)
router.get('/public', async (req, res) => {
  try {
    const channels = await Channel.find({
      type: 'public',
      'members.user': { $ne: req.user._id }
    })
    .populate('createdBy', 'username avatar')
    .populate('members.user', 'username avatar')
    .select('name description type memberCount createdAt')
    .sort({ createdAt: -1 })
    .limit(20);

    res.json({ channels });
  } catch (error) {
    console.error('Error fetching public channels:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new channel
router.post('/', [
  body('name')
    .isLength({ min: 1, max: 50 })
    .withMessage('Channel name must be between 1 and 50 characters')
    .matches(/^[a-z0-9-_]+$/)
    .withMessage('Channel name can only contain lowercase letters, numbers, hyphens, and underscores'),
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters'),
  body('type')
    .optional()
    .isIn(['public', 'private'])
    .withMessage('Type must be either public or private')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const { name, description, type = 'public' } = req.body;

    // Check if channel already exists
    const existingChannel = await Channel.findOne({ name });
    if (existingChannel) {
      return res.status(400).json({ message: 'Channel name already exists' });
    }

    // Create new channel
    const channel = new Channel({
      name,
      description,
      type,
      createdBy: req.user._id,
      members: [{
        user: req.user._id,
        role: 'admin',
        joinedAt: new Date()
      }]
    });

    await channel.save();

    // Add channel to user's channels
    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { channels: channel._id }
    });

    // Populate the response
    await channel.populate('createdBy', 'username avatar');
    await channel.populate('members.user', 'username avatar status');

    res.status(201).json({
      message: 'Channel created successfully',
      channel
    });

  } catch (error) {
    console.error('Error creating channel:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get specific channel
router.get('/:id', async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id)
      .populate('createdBy', 'username avatar')
      .populate('lastMessage');

    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    // Check if user is member
    if (!channel.isMember(req.user._id)) {
      return res.status(403).json({ message: 'Access denied' });
    }

    res.json({ channel });
  } catch (error) {
    console.error('Error fetching channel:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Join channel
router.post('/:id/join', async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);

    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    // Check if channel is public or user is already member
    if (channel.type === 'private' && !channel.isMember(req.user._id)) {
      return res.status(403).json({ message: 'Cannot join private channel' });
    }

    if (channel.isMember(req.user._id)) {
      return res.status(400).json({ message: 'Already a member of this channel' });
    }

    // Add user to channel
    await channel.addMember(req.user._id);

    // Add channel to user's channels
    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { channels: channel._id }
    });

    // Populate the response
    await channel.populate('members.user', 'username avatar status');

    res.json({
      message: 'Successfully joined channel',
      channel
    });

  } catch (error) {
    console.error('Error joining channel:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Leave channel
router.post('/:id/leave', async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);

    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    if (!channel.isMember(req.user._id)) {
      return res.status(400).json({ message: 'Not a member of this channel' });
    }

    // Check if user is the creator (prevent leaving if they're the only admin)
    const userMember = channel.members.find(member => 
      member.user.toString() === req.user._id.toString()
    );

    if (userMember.role === 'admin') {
      const adminCount = channel.members.filter(member => member.role === 'admin').length;
      if (adminCount === 1) {
        return res.status(400).json({ 
          message: 'Cannot leave channel as the only admin. Transfer ownership or delete the channel.' 
        });
      }
    }

    // Remove user from channel
    await channel.removeMember(req.user._id);

    // Remove channel from user's channels
    await User.findByIdAndUpdate(req.user._id, {
      $pull: { channels: channel._id }
    });

    res.json({ message: 'Successfully left channel' });

  } catch (error) {
    console.error('Error leaving channel:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update channel
router.put('/:id', [
  body('description')
    .optional()
    .isLength({ max: 500 })
    .withMessage('Description must be less than 500 characters'),
  body('type')
    .optional()
    .isIn(['public', 'private'])
    .withMessage('Type must be either public or private')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ 
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const channel = await Channel.findById(req.params.id);

    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    // Check if user is admin
    const userMember = channel.members.find(member => 
      member.user.toString() === req.user._id.toString()
    );

    if (!userMember || userMember.role !== 'admin') {
      return res.status(403).json({ message: 'Only admins can update channel' });
    }

    const { description, type } = req.body;
    const updateData = {};

    if (description !== undefined) updateData.description = description;
    if (type !== undefined) updateData.type = type;

    const updatedChannel = await Channel.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    )
    .populate('createdBy', 'username avatar')
    .populate('members.user', 'username avatar status');

    res.json({
      message: 'Channel updated successfully',
      channel: updatedChannel
    });

  } catch (error) {
    console.error('Error updating channel:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete channel
router.delete('/:id', async (req, res) => {
  try {
    const channel = await Channel.findById(req.params.id);

    if (!channel) {
      return res.status(404).json({ message: 'Channel not found' });
    }

    // Check if user is the creator
    if (channel.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Only the creator can delete the channel' });
    }

    // Remove channel from all users
    await User.updateMany(
      { channels: channel._id },
      { $pull: { channels: channel._id } }
    );

    // Delete the channel
    await Channel.findByIdAndDelete(req.params.id);

    res.json({ message: 'Channel deleted successfully' });

  } catch (error) {
    console.error('Error deleting channel:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
