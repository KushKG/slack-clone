const mongoose = require('mongoose');

const directMessageSchema = new mongoose.Schema({
  participants: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  }],
  lastMessage: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Message'
  },
  unreadCount: {
    type: Map,
    of: Number,
    default: new Map()
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Ensure participants array has exactly 2 users
directMessageSchema.pre('save', function(next) {
  if (this.participants.length !== 2) {
    return next(new Error('Direct message must have exactly 2 participants'));
  }
  next();
});

// Index for faster queries
directMessageSchema.index({ participants: 1 });
directMessageSchema.index({ updatedAt: -1 });

// Method to get the other participant
directMessageSchema.methods.getOtherParticipant = function(userId) {
  return this.participants.find(id => id.toString() !== userId.toString());
};

// Method to check if user is participant
directMessageSchema.methods.isParticipant = function(userId) {
  return this.participants.some(id => id.toString() === userId.toString());
};

// Static method to find or create DM between two users
directMessageSchema.statics.findOrCreate = async function(user1Id, user2Id) {
  // Sort IDs to ensure consistent ordering
  const sortedIds = [user1Id, user2Id].sort();
  
  let dm = await this.findOne({
    participants: { $all: sortedIds }
  });
  
  if (!dm) {
    dm = new this({
      participants: sortedIds
    });
    await dm.save();
  }
  
  return dm;
};

module.exports = mongoose.model('DirectMessage', directMessageSchema);
