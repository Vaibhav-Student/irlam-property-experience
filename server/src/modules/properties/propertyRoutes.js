const express = require('express');
const {
  getProperties,
  getPropertyCounts,
  getListingAreas,
  compareProperties,
  getPropertyById,
} = require('./propertyController');

const router = express.Router();

// Static segments must be registered before the /:id route.
router.get('/areas', getListingAreas);
router.get('/counts', getPropertyCounts);
router.get('/compare', compareProperties);
router.get('/', getProperties);
router.get('/:id', getPropertyById);

module.exports = router;


