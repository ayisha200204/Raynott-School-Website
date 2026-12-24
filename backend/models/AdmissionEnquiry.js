const mongoose = require('mongoose');

const admissionEnquirySchema = new mongoose.Schema({
  studentName: { type: String, required: true },
  dateOfBirth: { type: Date, required: true },
  gender: { type: String, required: true },
  classApplyingFor: { type: String, required: true },
  previousSchool: { type: String },
  parentName: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  email: { type: String, required: true },
  residentialAddress: { type: String, required: true },
  additionalRequirements: { type: String },
}, {
  timestamps: true, // Automatically adds createdAt and updatedAt fields
});

const AdmissionEnquiry = mongoose.model('AdmissionEnquiry', admissionEnquirySchema);

module.exports = AdmissionEnquiry;
