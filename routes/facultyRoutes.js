const express = require('express');
const router = express.Router();
const {
  getFaculties,
  getFaculty,
  getFacultiesByCategory,
} = require('../controllers/facultyController');

router.get('/', getFaculties);
router.get('/category/:category', getFacultiesByCategory);
router.get('/:slug', getFaculty);

module.exports = router;