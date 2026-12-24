const mongoose = require('mongoose');

const careerApplicationSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phoneNumber: { type: String, required: true },
  position: { type: String, required: true },
  qualification: { type: String, required: true },
  experience: { type: String, required: true },
  coverMessage: { type: String },
  // We will add the resume field later when we implement file uploads
}, {
  timestamps: true,
});

const CareerApplication = mongoose.model('CareerApplication', careerApplicationSchema);

module.exports = CareerApplication;