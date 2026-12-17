const express = require('express');
const { createEnquiry, getMyEnquiries } = require('./enquiryController');
const { protect, guestOrAuthenticated } = require('../../middleware/authMiddleware');

const router = express.Router();

router.post('/', guestOrAuthenticated, createEnquiry);
router.get('/my', protect, getMyEnquiries);

module.exports = router;


