const mongoose = require('mongoose');

const assessmentQuestionSchema = new mongoose.Schema(
  {
    question: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
    },
    category: {
      type: String,
      required: true,
      enum: [
        'Academic Interests',
        'Favourite Subjects',
        'Personal Strengths',
        'Skills and Abilities',
        'Preferred Activities',
        'Career Interests',
        'Future Goals',
        'Work Environment',
      ],
    },
    questionType: {
      type: String,
      enum: ['multiple-choice', 'text', 'text-number'],
      default: 'multiple-choice',
    },
    options: {
      type: [String],
      default: [],
    },
    order: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Validate: Multiple-choice questions must have at least 2 options
assessmentQuestionSchema.pre('validate', function () {
  if (
    this.questionType === 'multiple-choice' &&
    (!this.options || this.options.length < 2)
  ) {
    this.invalidate(
      'options',
      'Multiple-choice questions must have at least 2 options'
    );
  }
});

module.exports = mongoose.model('AssessmentQuestion', assessmentQuestionSchema);