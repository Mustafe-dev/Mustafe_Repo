const mongoose = require('mongoose');

const assessmentResultSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    answers: [
      {
        questionId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'AssessmentQuestion',
        },
        question: String,
        questionType: String,
        answer: String,        // MC / Text
        numberValue: Number,   // For text-number
        textValue: String,     // For text-number
      },
    ],
    recommendedFaculties: [
      {
        faculty: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'Faculty',
        },
        reason: String,
      },
    ],
    careers: { type: [String], default: [] },
    skills: { type: [String], default: [] },
    strengths: { type: [String], default: [] },
    suggestions: { type: [String], default: [] },
    aiSummary: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AssessmentResult', assessmentResultSchema);