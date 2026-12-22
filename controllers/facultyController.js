const Faculty = require('../models/Faculty');

// @desc    Get all faculties
// @route   GET /api/faculties
// @access  Public
const getFaculties = async (req, res) => {
  try {
    const { category, search } = req.query;

    const filter = {};
    if (category) filter.category = category;
    if (search) {
      filter.name = { $regex: search, $options: 'i' };
    }

    const faculties = await Faculty.find(filter).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: faculties.length,
      data: faculties,
    });
  } catch (error) {
    console.error('Get faculties error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching faculties',
    });
  }
};

// @desc    Get single faculty by slug or id
// @route   GET /api/faculties/:slug
// @access  Public
const getFaculty = async (req, res) => {
  try {
    const { slug } = req.params;

    // Try by slug first, then by ObjectId
    let faculty = await Faculty.findOne({ slug });

    if (!faculty && slug.match(/^[0-9a-fA-F]{24}$/)) {
      faculty = await Faculty.findById(slug);
    }

    if (!faculty) {
      return res.status(404).json({
        success: false,
        message: 'Faculty not found',
      });
    }

    res.status(200).json({
      success: true,
      data: faculty,
    });
  } catch (error) {
    console.error('Get faculty error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching faculty',
    });
  }
};

// @desc    Get faculties by category
// @route   GET /api/faculties/category/:category
// @access  Public
const getFacultiesByCategory = async (req, res) => {
  try {
    const { category } = req.params;
    const faculties = await Faculty.find({ category }).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: faculties.length,
      data: faculties,
    });
  } catch (error) {
    console.error('Get faculties by category error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching faculties by category',
    });
  }
};

module.exports = {
  getFaculties,
  getFaculty,
  getFacultiesByCategory,
};