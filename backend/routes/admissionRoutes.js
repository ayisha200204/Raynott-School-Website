const express = require('express');
const router = express.Router();
const { createAdmissionEnquiry } = require('../controllers/admissionController');

// POST /api/admissions/enquire
router.post('/enquire', createAdmissionEnquiry);

module.exports = router;
