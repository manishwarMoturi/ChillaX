const mongoose = require('mongoose');

/**
 * Student Schema
 * Fields: name, rollNo, department (all required)
 * rollNo must be unique
 */
const studentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true
    },
    rollNo: {
      type: String,
      required: [true, 'Roll number is required'],
      unique: true,
      trim: true,
      uppercase: true
    },
    department: {
      type: String,
      required: [true, 'Department is required'],
      trim: true
    }
  },
  {
    timestamps: true // Adds createdAt and updatedAt fields
  }
);

// Indexes for performance optimization
// 1. rollNo has unique index (automatically created by schema with unique: true)
// 2. Index on department for filtering
studentSchema.index({ department: 1 });
// 3. Index on name for search
studentSchema.index({ name: 1 });

const Student = mongoose.model('Student', studentSchema);

module.exports = Student;
