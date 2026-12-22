const mongoose = require('mongoose');

const universitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    logo: { type: String, default: '' },
    image: { type: String, default: '' },
    location: { type: String, required: true },
    description: { type: String, default: '' },
    website: { type: String, default: '' },
    faculties: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Faculty' }],
    departments: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Department' }],
    isSampleData: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('University', universitySchema);