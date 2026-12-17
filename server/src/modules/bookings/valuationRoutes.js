const express = require('express');
const { createValuation, getMyValuations } = require('./valuationController');
const { protect, guestOrAuthenticated } = require('../../middleware/authMiddleware');

const router = express.Router();

router.post('/', guestOrAuthenticated, createValuation);
router.get('/my', protect, getMyValuations);

module.exports = router;


