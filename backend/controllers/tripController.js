const Trip = require('../models/Trip');
const { generateItineraryAI } = require('../services/gemini');

/**
 * @desc    Create a new trip
 * @route   POST /api/trips
 * @access  Private
 */
const createTrip = async (req, res) => {
  try {
    const { title, destination, startDate, endDate, budget, travelStyle, interests } = req.body;

    if (!title || !destination || !startDate || !endDate || budget === undefined) {
      return res.status(400).json({ success: false, message: 'Please provide all required fields' });
    }

    const trip = await Trip.create({
      user: req.user._id,
      title,
      destination,
      startDate,
      endDate,
      budget,
      travelStyle: travelStyle || req.user.travelStyle || 'Solo Explorer',
      interests: interests || req.user.interests || [],
      // Initialize an empty itinerary framework based on the date range
      itinerary: generateEmptyItinerary(startDate, endDate)
    });

    return res.status(201).json({ success: true, trip });
  } catch (error) {
    console.error(`[Create Trip Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get all trips of the logged-in user
 * @route   GET /api/trips
 * @access  Private
 */
const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ user: req.user._id }).sort({ startDate: 1 });
    return res.json({ success: true, trips });
  } catch (error) {
    console.error(`[Get Trips Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get a single trip by ID
 * @route   GET /api/trips/:id
 * @access  Private
 */
const getTripById = async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found or unauthorized' });
    }

    return res.json({ success: true, trip });
  } catch (error) {
    console.error(`[Get Trip Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Update a trip (Itinerary, savedPlaces, expenses, hotels, notes, etc.)
 * @route   PUT /api/trips/:id
 * @access  Private
 */
const updateTrip = async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found or unauthorized' });
    }

    // Editable root fields
    if (req.body.title) trip.title = req.body.title;
    if (req.body.destination) trip.destination = req.body.destination;
    if (req.body.budget !== undefined) trip.budget = req.body.budget;
    if (req.body.notes !== undefined) trip.notes = req.body.notes;
    if (req.body.travelStyle) trip.travelStyle = req.body.travelStyle;
    if (req.body.interests) trip.interests = req.body.interests;

    // Direct object updates (from dynamic actions in Wanderlog style)
    if (req.body.itinerary) trip.itinerary = req.body.itinerary;
    if (req.body.savedPlaces) trip.savedPlaces = req.body.savedPlaces;
    if (req.body.hotels) trip.hotels = req.body.hotels;
    if (req.body.restaurants) trip.restaurants = req.body.restaurants;
    if (req.body.expenses) trip.expenses = req.body.expenses;
    if (req.body.weatherInfo) trip.weatherInfo = req.body.weatherInfo;
    if (req.body.aiRecommendations) trip.aiRecommendations = req.body.aiRecommendations;

    const updatedTrip = await trip.save();
    return res.json({ success: true, trip: updatedTrip });
  } catch (error) {
    console.error(`[Update Trip Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Delete a trip
 * @route   DELETE /api/trips/:id
 * @access  Private
 */
const deleteTrip = async (req, res) => {
  try {
    const result = await Trip.deleteOne({ _id: req.params.id, user: req.user._id });

    if (result.deletedCount === 0) {
      return res.status(404).json({ success: false, message: 'Trip not found or unauthorized' });
    }

    return res.json({ success: true, message: 'Trip deleted successfully' });
  } catch (error) {
    console.error(`[Delete Trip Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

// Helper: generate empty day blocks for a given start and end date
function generateEmptyItinerary(start, end) {
  const sDate = new Date(start);
  const eDate = new Date(end);
  const diffTime = Math.abs(eDate - sDate);
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // Include final day
  
  const itinerary = [];
  for (let i = 1; i <= diffDays; i++) {
    const current = new Date(sDate);
    current.setDate(sDate.getDate() + (i - 1));
    itinerary.push({
      dayNumber: i,
      date: current,
      activities: []
    });
  }
  return itinerary;
}

/**
 * @desc    Generate AI itinerary for a specific trip
 * @route   POST /api/trips/:id/generate
 * @access  Private
 */
const generateItinerary = async (req, res) => {
  try {
    const trip = await Trip.findOne({ _id: req.params.id, user: req.user._id });

    if (!trip) {
      return res.status(404).json({ success: false, message: 'Trip not found or unauthorized' });
    }

    console.log(`[Itinerary Generation] Starting AI planner for Trip ID: ${trip._id} (${trip.destination})`);
    
    // Call Gemini Service (or fallback)
    const aiData = await generateItineraryAI(trip);

    // Save outputs directly to our trip model
    trip.itinerary = aiData.itinerary || trip.itinerary;
    trip.hotels = aiData.hotels || trip.hotels;
    trip.restaurants = aiData.restaurants || trip.restaurants;
   trip.soloTravelerInsights =
  aiData.soloTravelerInsights ||
  trip.soloTravelerInsights;
    trip.aiRecommendations = aiData.aiRecommendations || trip.aiRecommendations;
    trip.weatherInfo = aiData.weatherInfo || trip.weatherInfo;

    const savedTrip = await trip.save();
    console.log(`[Itinerary Generation] AI planning completed successfully for Trip ID: ${trip._id}`);

    return res.json({ success: true, trip: savedTrip });
  } catch (error) {
    console.error(`[AI Generation Controller Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  createTrip,
  getTrips,
  getTripById,
  updateTrip,
  deleteTrip,
  generateItinerary
};
