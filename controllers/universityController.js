const University = require('../models/University');
const UniversityRanking = require('../models/UniversityRanking');

// @desc    Get all universities (search + filter by location)
// @route   GET /api/universities
// @access  Public
const getUniversities = async (req, res) => {
  try {
    const { search, location } = req.query;

    const filter = {};
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }
    if (location) {
      filter.location = { $regex: location, $options: 'i' };
    }

    const universities = await University.find(filter)
      .populate('faculties', 'name slug category')
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: universities.length,
      data: universities,
    });
  } catch (error) {
    console.error('Get universities error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching universities',
    });
  }
};

// @desc    Get single university
// @route   GET /api/universities/:id
// @access  Public
const getUniversity = async (req, res) => {
  try {
    const university = await University.findById(req.params.id)
      .populate('faculties', 'name slug category')
      .populate('departments', 'name description');

    if (!university) {
      return res.status(404).json({
        success: false,
        message: 'University not found',
      });
    }

    res.status(200).json({
      success: true,
      data: university,
    });
  } catch (error) {
    console.error('Get university error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching university',
    });
  }
};

// @desc    Get universities that offer a specific faculty
// @route   GET /api/universities/by-faculty/:facultyId
// @access  Public
const getUniversitiesByFaculty = async (req, res) => {
  try {
    const { facultyId } = req.params;
    const universities = await University.find({
      faculties: facultyId,
    }).populate('faculties', 'name slug category');

    res.status(200).json({
      success: true,
      count: universities.length,
      data: universities,
    });
  } catch (error) {
    console.error('Get universities by faculty error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching universities by faculty',
    });
  }
};

// @desc    Get university rankings (verified only)
// @route   GET /api/universities/rankings
// @access  Public
const getRankings = async (req, res) => {
  try {
    const rankings = await UniversityRanking.find({ isVerified: true })
      .populate('university', 'name location website')
      .sort({ rank: 1 });

    res.status(200).json({
      success: true,
      count: rankings.length,
      data: rankings,
    });
  } catch (error) {
    console.error('Get rankings error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching rankings',
    });
  }
};

module.exports = {
  getUniversities,
  getUniversity,
  getUniversitiesByFaculty,
  getRankings,
};