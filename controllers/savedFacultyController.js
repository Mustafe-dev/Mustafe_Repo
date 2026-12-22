const SavedFaculty = require('../models/SavedFaculty');
const Faculty = require('../models/Faculty');

// @desc    Save a faculty
// @route   POST /api/saved-faculties
// @access  Private
const saveFaculty = async (req, res) => {
  try {
    const { facultyId } = req.body;

    if (!facultyId) {
      return res.status(400).json({
        success: false,
        message: 'Faculty ID is required',
      });
    }

    // Check faculty exists
    const faculty = await Faculty.findById(facultyId);
    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found',
      });
    }

    // Check duplicate
    const existing = await SavedFaculty.findOne({
      user: req.user._id,
      faculty: facultyId,
    });

    if (existing) {
      return res.status(400).json({
        success: false,
        message: 'Faculty already saved',
      });
    }

    const saved = await SavedFaculty.create({
      user: req.user._id,
      faculty: facultyId,
    });

    res.status(201).json({
      success: true,
      message: 'Faculty saved successfully',
      data: saved,
    });
  } catch (error) {
    console.error('Save faculty error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error saving faculty',
    });
  }
};

// @desc    Get user's saved faculties
// @route   GET /api/saved-faculties
// @access  Private
const getSavedFaculties = async (req, res) => {
  try {
    const saved = await SavedFaculty.find({ user: req.user._id })
      .populate('faculty')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: saved.length,
      data: saved,
    });
  } catch (error) {
    console.error('Get saved faculties error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching saved faculties',
    });
  }
};

// @desc    Remove saved faculty
// @route   DELETE /api/saved-faculties/:id
// @access  Private
const removeSavedFaculty = async (req, res) => {
  try {
    const saved = await SavedFaculty.findOne({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!saved) {
      return res.status(404).json({
        success: false,
        message: 'Saved faculty not found',
      });
    }

    await saved.deleteOne();

    res.status(200).json({
      success: true,
      message: 'Faculty removed from saved',
    });
  } catch (error) {
    console.error('Remove saved faculty error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error removing saved faculty',
    });
  }
};

module.exports = { saveFaculty, getSavedFaculties, removeSavedFaculty };