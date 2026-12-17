const express = require('express');
const {
  getDashboard,
  updateProfile,
  changePassword,
  getSavedProperties,
  toggleSavedProperty,
} = require('./userController');
const { protect } = require('../../middleware/authMiddleware');
const { uploadAvatar } = require('../../middleware/uploadMiddleware');

const router = express.Router();

router.use(protect); // every /api/users route requires sign-in

router.get('/dashboard', getDashboard);
router.put('/profile', uploadAvatar, updateProfile);
router.put('/change-password', changePassword);
router.get('/saved', getSavedProperties);
router.route('/saved/:propertyId').post(toggleSavedProperty).put(toggleSavedProperty).delete(toggleSavedProperty);

module.exports = router;


