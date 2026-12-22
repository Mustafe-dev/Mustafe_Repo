const AssessmentQuestion = require('../models/AssessmentQuestion');
const AssessmentResult = require('../models/AssessmentResult');
const Faculty = require('../models/Faculty');
const { analyzeAssessment } = require('../services/geminiService');

// @desc    Get all assessment questions
// @route   GET /api/assessments/questions
// @access  Private
const getQuestions = async (req, res) => {
  try {
    const questions = await AssessmentQuestion.find().sort({ order: 1 });

    res.status(200).json({
      success: true,
      count: questions.length,
      data: questions,
    });
  } catch (error) {
    console.error('Get questions error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching questions',
    });
  }
};

// @desc    Submit assessment answers
// @route   POST /api/assessments/submit
// @access  Private
const submitAssessment = async (req, res) => {
  try {
    const { answers } = req.body || {};

    if (!answers || !Array.isArray(answers) || answers.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Please provide assessment answers',
      });
    }

    // Validate each answer has question & answer
    const invalid = answers.some(
      (a) => !a || !a.question || (a.answer === undefined && a.numberValue === undefined && a.textValue === undefined)
    );
    if (invalid) {
      return res.status(400).json({
        success: false,
        message: 'Each answer must include a question and an answer value',
      });
    }

    // Fetch faculties from DB (AI context)
    const faculties = await Faculty.find();

    // Run AI analysis (Gemini or fallback)
    const analysis = await analyzeAssessment(answers, faculties);

    // Map faculty names → ObjectIds
    const recommendedFaculties = (analysis.recommendedFaculties || [])
      .map((rec) => {
        const faculty = faculties.find(
          (f) => f.name.toLowerCase() === rec.facultyName.toLowerCase()
        );
        if (!faculty) return null;
        return { faculty: faculty._id, reason: rec.reason };
      })
      .filter(Boolean);

    // Save result
    const result = await AssessmentResult.create({
      user: req.user._id,
      answers,
      recommendedFaculties,
      careers: analysis.careers || [],
      skills: analysis.skills || [],
      strengths: analysis.strengths || [],
      suggestions: analysis.suggestions || [],
      aiSummary: analysis.aiSummary || '',
    });

    await result.populate('recommendedFaculties.faculty', 'name category description');

    res.status(201).json({
      success: true,
      message: 'Assessment submitted successfully',
      data: result,
    });
  } catch (error) {
    console.error('Submit assessment error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error submitting assessment',
    });
  }
};

// @desc    Get assessment history for current user
// @route   GET /api/assessments/history
// @access  Private
const getHistory = async (req, res) => {
  try {
    const results = await AssessmentResult.find({ user: req.user._id })
      .populate('recommendedFaculties.faculty', 'name category')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: results.length,
      data: results,
    });
  } catch (error) {
    console.error('Get history error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching history',
    });
  }
};

// @desc    Get single assessment result
// @route   GET /api/assessments/:id
// @access  Private
const getResult = async (req, res) => {
  try {
    const result = await AssessmentResult.findOne({
      _id: req.params.id,
      user: req.user._id,
    }).populate('recommendedFaculties.faculty', 'name category description');

    if (!result) {
      return res.status(404).json({
        success: false,
        message: 'Assessment result not found',
      });
    }

    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Get result error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching result',
    });
  }
};

module.exports = { getQuestions, submitAssessment, getHistory, getResult };