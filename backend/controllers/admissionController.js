const AdmissionEnquiry = require('../models/AdmissionEnquiry');

// @desc    Create a new admission enquiry
// @route   POST /api/admissions/enquire
// @access  Public
const createAdmissionEnquiry = async (req, res) => {
  try {
    const {
      studentName,
      dateOfBirth,
      gender,
      classApplyingFor,
      previousSchool,
      parentName,
      phoneNumber,
      email,
      residentialAddress,
      additionalRequirements,
    } = req.body;

    const enquiry = new AdmissionEnquiry({
      studentName,
      dateOfBirth,
      gender,
      classApplyingFor,
      previousSchool,
      parentName,
      phoneNumber,
      email,
      residentialAddress,
      additionalRequirements,
    });

    const createdEnquiry = await enquiry.save();
    res.status(201).json({
      message: 'Enquiry submitted successfully!',
      enquiry: createdEnquiry,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error. Please try again later.', error: error.message });
  }
};

module.exports = { createAdmissionEnquiry };
