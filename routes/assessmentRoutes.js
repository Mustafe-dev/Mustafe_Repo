const express = require('express');
const router = express.Router();
const {
  getQuestions,
  submitAssessment,
  getHistory,
  getResult,
} = require('../controllers/assessmentController');
const { protect } = require('../middleware/authMiddleware');

// GET /api/assessments/questions
router.get('/questions', protect, getQuestions);

// POST /api/assessments/submit
router.post('/submit', protect, submitAssessment);

// GET /api/assessments/history
router.get('/history', protect, getHistory);

// GET /api/assessments/:id
router.get('/:id', protect, getResult);

module.exports = router;