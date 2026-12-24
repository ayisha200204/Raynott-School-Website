const express = require('express');
const router = express.Router();
const { createCareerApplication } = require('../controllers/careerController');

// POST /api/careers/apply
router.post('/apply', createCareerApplication);

module.exports = router;