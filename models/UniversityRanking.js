const mongoose = require('mongoose');

const universityRankingSchema = new mongoose.Schema(
  {
    university: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'University',
      required: true,
    },
    rank: { type: Number, required: true },
    source: { type: String, required: true },
    year: { type: Number, required: true },
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('UniversityRanking', universityRankingSchema);