const express = require('express');
const router = express.Router();
const {
  getUniversities,
  getUniversity,
  getUniversitiesByFaculty,
  getRankings,
} = require('../controllers/universityController');

router.get('/', getUniversities);
router.get('/rankings', getRankings);
router.get('/by-faculty/:facultyId', getUniversitiesByFaculty);
router.get('/:id', getUniversity);

module.exports = router;