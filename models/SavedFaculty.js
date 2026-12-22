const mongoose = require('mongoose');

const savedFacultySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    faculty: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Faculty',
      required: true,
    },
  },
  { timestamps: true }
);

// Prevent duplicate saved entries
savedFacultySchema.index({ user: 1, faculty: 1 }, { unique: true });

module.exports = mongoose.model('SavedFaculty', savedFacultySchema);