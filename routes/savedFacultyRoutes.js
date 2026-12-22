const express = require('express');
const router = express.Router();
const {
  saveFaculty,
  getSavedFaculties,
  removeSavedFaculty,
} = require('../controllers/savedFacultyController');
const { protect } = require('../middleware/authMiddleware');

router.post('/', protect, saveFaculty);
router.get('/', protect, getSavedFaculties);
router.delete('/:id', protect, removeSavedFaculty);

module.exports = router;