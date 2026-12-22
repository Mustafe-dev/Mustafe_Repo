const Department = require('../models/Department');

// @desc    Get all departments (optional ?faculty=id)
// @route   GET /api/departments
// @access  Public
const getDepartments = async (req, res) => {
  try {
    const { faculty } = req.query;
    const filter = {};
    if (faculty) filter.faculty = faculty;

    const departments = await Department.find(filter)
      .populate('faculty', 'name slug category')
      .sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: departments.length,
      data: departments,
    });
  } catch (error) {
    console.error('Get departments error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching departments',
    });
  }
};

// @desc    Get single department
// @route   GET /api/departments/:id
// @access  Public
const getDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id).populate(
      'faculty',
      'name slug category'
    );

    if (!department) {
      return res.status(404).json({
        success: false,
        message: 'Department not found',
      });
    }

    res.status(200).json({
      success: true,
      data: department,
    });
  } catch (error) {
    console.error('Get department error:', error.message);
    res.status(500).json({
      success: false,
      message: 'Server error fetching department',
    });
  }
};

module.exports = { getDepartments, getDepartment };