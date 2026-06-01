const express = require('express');
const router = express.Router();
const { searchFood, searchHostels, searchAttractions } = require('../controllers/discoveryController');
const { protect } = require('../middleware/auth');

// Secure all endpoints
router.use(protect);

router.get('/food', searchFood);
router.get('/hostels', searchHostels);
router.get('/attractions', searchAttractions);

module.exports = router;
