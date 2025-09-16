const express = require('express');
const User = require('../models/User');
const DirectMessage = require('../models/DirectMessage');
const { authenticateToken } = require('../middleware/auth');

const router = express.Router();

// Get all users (for DM creation)
router.get('/', async (req, res) => {
  try {
    const { search, limit = 20 } = req.query;
    
    let query = {};
    if (search) {
      query = {
        $or: [
          { username: { $regex: search, $options: 'i' } },
          { email: { $regex: search, $options: 'i' } }
        ]
      };
    }

    const users = await User.find(query)
      .select('username avatar status lastSeen')
      .limit(parseInt(limit))
      .sort({ username: 1 });

    res.json({ users });
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user profile
router.get('/profile', async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('channels', 'name type')
      .populate('directMessages');

    res.json({ user });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user profile
router.put('/profile', async (req, res) => {
  try {
    const { username, avatar, status } = req.body;
    const updateData = {};

    if (username !== undefined) {
      // Check if username is already taken
      const existingUser = await User.findOne({ 
        username, 
        _id: { $ne: req.user._id } 
      });
      
      if (existingUser) {
        return res.status(400).json({ message: 'Username already taken' });
      }
      
      updateData.username = username;
    }

    if (avatar !== undefined) updateData.avatar = avatar;
    if (status !== undefined) updateData.status = status;

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true }
    ).select('-password');

    res.json({
      message: 'Profile updated successfully',
      user: updatedUser
    });

  } catch (error) {
    console.error('Error updating profile:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's direct messages
router.get('/dms', async (req, res) => {
  try {
    const dms = await DirectMessage.find({
      participants: req.user._id,
      isActive: true
    })
    .populate('participants', 'username avatar status')
    .populate('lastMessage')
    .sort({ updatedAt: -1 });

    res.json({ dms });
  } catch (error) {
    console.error('Error fetching DMs:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get specific user
router.get('/:userId', async (req, res) => {
  try {
    const user = await User.findById(req.params.userId)
      .select('username avatar status lastSeen');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Start direct message with user
router.post('/:userId/dm', async (req, res) => {
  try {
    const { userId } = req.params;

    // Check if target user exists
    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Don't allow DM with self
    if (userId === req.user._id.toString()) {
      return res.status(400).json({ message: 'Cannot start DM with yourself' });
    }

    // Find or create DM
    const dm = await DirectMessage.findOrCreate(req.user._id, userId);
    
    // Add DM to both users if not already present
    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { directMessages: dm._id }
    });
    
    await User.findByIdAndUpdate(userId, {
      $addToSet: { directMessages: dm._id }
    });

    // Populate participants
    await dm.populate('participants', 'username avatar status');

    res.json({
      message: 'Direct message started',
      dm
    });

  } catch (error) {
    console.error('Error starting DM:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update user status
router.put('/status', async (req, res) => {
  try {
    const { status } = req.body;

    if (!['online', 'away', 'busy', 'offline'].includes(status)) {
      return res.status(400).json({ 
        message: 'Invalid status. Must be online, away, busy, or offline' 
      });
    }

    const updateData = { status };
    
    if (status === 'online') {
      updateData.lastSeen = new Date();
    }

    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      updateData,
      { new: true }
    ).select('-password');

    res.json({
      message: 'Status updated successfully',
      user: updatedUser
    });

  } catch (error) {
    console.error('Error updating status:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Start a direct message with another user
router.post('/:userId/dm', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user.id;

    // Don't allow DM with yourself
    if (userId === currentUserId) {
      return res.status(400).json({ message: 'Cannot start DM with yourself' });
    }

    // Check if user exists
    const otherUser = await User.findById(userId);
    if (!otherUser) {
      return res.status(404).json({ message: 'User not found' });
    }

    // Check if DM already exists between these users
    let dm = await DirectMessage.findOne({
      participants: { $all: [currentUserId, userId] }
    }).populate('participants', 'username avatar status');

    if (!dm) {
      // Create new DM
      dm = new DirectMessage({
        participants: [currentUserId, userId]
      });
      await dm.save();
      await dm.populate('participants', 'username avatar status');
    }

    res.json({ dm });
  } catch (error) {
    console.error('Error creating DM:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get DM details by ID
router.get('/dm/:dmId', authenticateToken, async (req, res) => {
  try {
    const { dmId } = req.params;
    const currentUserId = req.user.id;

    const dm = await DirectMessage.findOne({
      _id: dmId,
      participants: currentUserId
    }).populate('participants', 'username avatar status');

    if (!dm) {
      return res.status(404).json({ message: 'DM not found' });
    }

    res.json({ dm });
  } catch (error) {
    console.error('Error fetching DM:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get user's DMs
router.get('/dms', authenticateToken, async (req, res) => {
  try {
    const currentUserId = req.user.id;

    const dms = await DirectMessage.find({
      participants: currentUserId
    }).populate('participants', 'username avatar status')
      .sort({ updatedAt: -1 });

    res.json({ dms });
  } catch (error) {
    console.error('Error fetching DMs:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
