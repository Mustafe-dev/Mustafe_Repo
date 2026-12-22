const mongoose = require('mongoose');

const facultySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    category: {
      type: String,
      required: true,
      enum: [
        'Business and Administration',
        'Computing and Technologies',
        'Engineering',
        'Medicine and Health Sciences',
      ],
    },
    description: { type: String, required: true },
    whatIsIt: { type: String, required: true },
    whoIsSuitable: { type: String, required: true },
    subjects: { type: [String], default: [] },
    skills: { type: [String], default: [] },
    careerOpportunities: { type: [String], default: [] },
    jobMarketRelevance: { type: String, required: true },
    image: { type: String, default: '' },
    isSampleData: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Faculty', facultySchema);