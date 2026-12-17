const express = require('express');
const stats = require('./statsController');
const property = require('./propertyController');
const user = require('./userController');
const booking = require('./bookingController');
const content = require('./contentController');
const { protect, adminOnly } = require('../../middleware/authMiddleware');
const { uploadPropertyImages, upload } = require('../../middleware/uploadMiddleware');

const { validateRequest } = require('./adminValidation');
const router = express.Router();

router.param('id', validateRequest);
router.use(protect, adminOnly, validateRequest); // every admin route requires an admin token

router.get('/stats', stats.getStats);

// Requests entered by staff belong to the named contact, never the signed-in agent.
function onBehalfOfGuest(req, res, next) {
  res.locals.staffEntry = true;
  next();
}
router.post('/viewings', onBehalfOfGuest, require('../bookings/viewingController').createViewing);
router.post('/enquiries', onBehalfOfGuest, require('../bookings/enquiryController').createEnquiry);
router.post('/valuations', onBehalfOfGuest, require('../bookings/valuationController').createValuation);

// Properties CRUD (with image/floor-plan upload)
router.get('/properties', property.adminListProperties);
router.post('/properties', uploadPropertyImages, validateRequest, property.adminCreateProperty);
router.get('/properties/:id', property.adminGetProperty);
router.put('/properties/:id', uploadPropertyImages, validateRequest, property.adminUpdateProperty);
router.delete('/properties/:id', property.adminDeleteProperty);

// Users
router.post('/users', user.adminCreateUser);
router.get('/users', user.adminListUsers);
router.get('/users/:id', user.adminGetUser);
router.put('/users/:id', user.adminUpdateUser);
router.delete('/users/:id', user.adminDeleteUser);

// Viewings
router.get('/viewings', booking.adminListViewings);
router.get('/viewings/:id', booking.adminGetViewing);
router.put('/viewings/:id', booking.adminUpdateViewing);
router.delete('/viewings/:id', booking.adminDeleteViewing);

// Valuations
router.get('/valuations', booking.adminListValuations);
router.get('/valuations/:id', booking.adminGetValuation);
router.put('/valuations/:id', booking.adminUpdateValuation);
router.delete('/valuations/:id', booking.adminDeleteValuation);

// Enquiries
router.get('/enquiries', booking.adminListEnquiries);
router.get('/enquiries/:id', booking.adminGetEnquiry);
router.put('/enquiries/:id', booking.adminUpdateEnquiry);
router.delete('/enquiries/:id', booking.adminDeleteEnquiry);

// Content CMS (blogs, FAQs, area guides, testimonials, team)
router.get('/content', content.adminListContent);
router.post('/content', upload.single('coverImage'), validateRequest, content.adminCreateContent);
router.get('/content/:id', content.adminGetContent);
router.put('/content/:id', upload.single('coverImage'), validateRequest, content.adminUpdateContent);
router.delete('/content/:id', content.adminDeleteContent);

// Agency settings (singleton)
router.get('/settings', content.adminGetSettings);
router.put('/settings', content.adminUpdateSettings);

module.exports = router;


