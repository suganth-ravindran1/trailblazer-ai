const express = require('express');
const router = express.Router();
const { createTrip, getTrips, getTripById, updateTrip, deleteTrip, generateItinerary } = require('../controllers/tripController');
const { protect } = require('../middleware/auth');

// Secure all routes
router.use(protect);

router.route('/')
  .post(createTrip)
  .get(getTrips);

router.route('/:id')
  .get(getTripById)
  .put(updateTrip)
  .delete(deleteTrip);

router.post('/:id/generate', generateItinerary);

module.exports = router;
