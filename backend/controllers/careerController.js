const CareerApplication = require('../models/CareerApplication');

// @desc    Create a new career application
// @route   POST /api/careers/apply
// @access  Public
const createCareerApplication = async (req, res) => {
  try {
    const {
      fullName,
      email,
      phoneNumber,
      position,
      qualification,
      experience,
      coverMessage,
    } = req.body;

    const application = new CareerApplication({
      fullName,
      email,
      phoneNumber,
      position,
      qualification,
      experience,
      coverMessage,
    });

    const createdApplication = await application.save();
    res.status(201).json({
      message: 'Application submitted successfully! We will get back to you soon.',
      application: createdApplication,
    });
  } catch (error) {
    console.error('CAREER_APPLICATION_ERROR:', error); // Log the full error to the console
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: 'Please ensure all required fields are filled out correctly.' });
    }
    res.status(500).json({ message: 'Server error. Please try again later.' });
  }
};

module.exports = { createCareerApplication };