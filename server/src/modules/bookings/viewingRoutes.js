const express = require('express');
const { availability, createViewing, getMyViewings, cancelViewing, rescheduleViewing } = require('./viewingController');
const { protect, guestOrAuthenticated } = require('../../middleware/authMiddleware');

const router = express.Router();

router.post('/', guestOrAuthenticated, createViewing);
router.get('/availability', availability);
router.get('/my', protect, getMyViewings);
router.put('/:id/reschedule', protect, rescheduleViewing);
router.put('/:id/cancel', protect, cancelViewing);

module.exports = router;


