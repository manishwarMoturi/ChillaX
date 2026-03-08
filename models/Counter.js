const mongoose = require('mongoose');

/**
 * Counter Schema for Roll Number Sequence Generation
 * Stores sequence numbers for each unique roll number prefix
 * Example: { key: "24R23CSE", sequence: 5 } means next roll will be 24R23CSE006
 */
const counterSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  sequence: {
    type: Number,
    required: true,
    default: 0
  }
}, {
  timestamps: true
});

/**
 * Get next sequence number atomically
 * @param {string} key - The prefix key (e.g., "24R23CSE")
 * @returns {Promise<number>} - The next sequence number
 */
counterSchema.statics.getNextSequence = async function(key) {
  const counter = await this.findOneAndUpdate(
    { key },
    { $inc: { sequence: 1 } },
    { 
      new: true,          // Return updated document
      upsert: true,       // Create if doesn't exist
      setDefaultsOnInsert: true
    }
  );
  
  return counter.sequence;
};

const Counter = mongoose.model('Counter', counterSchema);

module.exports = Counter;
