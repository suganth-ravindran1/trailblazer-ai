const { calculateHostelScore, calculateFoodScore, calculateAttractionScore, getAIReason } = require('../services/recommendation');

// Rich localized directories for search database simulation
const FOOD_DIRECTORY = {
  goa: [
    { name: 'Vinayak Family Restaurant', rating: 4.7, priceTier: 'Under ₹200', cuisine: 'Goan Fish Thali', location: 'Assagao, Goa', tags: ['Non-Vegetarian'], lat: 15.5966, lng: 73.8222 },
    { name: 'Artjuna Cafe', rating: 4.5, priceTier: 'Under ₹500', cuisine: 'Mediterranean & Bakery', location: 'Anjuna, Goa', tags: ['Vegetarian', 'Vegan'], lat: 15.5804, lng: 73.7431 },
    { name: 'Ritz Classic', rating: 4.6, priceTier: 'Under ₹500', cuisine: 'Traditional Goan Seafood', location: 'Panaji, Goa', tags: ['Non-Vegetarian'], lat: 15.4989, lng: 73.8278 },
    { name: 'Corner Pocket Street Food', rating: 4.4, priceTier: 'Under ₹100', cuisine: 'Cutlet Bread & Croquettes', location: 'Mapusa, Goa', tags: ['Non-Vegetarian'], lat: 15.5937, lng: 73.8142 },
    { name: 'Sai Bhojanalaya Veg thali', rating: 4.3, priceTier: 'Under ₹100', cuisine: 'North & South Indian Meals', location: 'Calangute, Goa', tags: ['Vegetarian'], lat: 15.5408, lng: 73.7644 }
  ],
  bangalore: [
    { name: 'MTR (Mavalli Tiffin Room)', rating: 4.8, priceTier: 'Under ₹100', cuisine: 'South Indian Breakfast', location: 'Lalbagh Road, Bangalore', tags: ['Vegetarian'], lat: 12.9554, lng: 77.5855 },
    { name: 'Vidyarthi Bhavan', rating: 4.7, priceTier: 'Under ₹100', cuisine: 'Masala Dosa', location: 'Gandhi Bazaar, Bangalore', tags: ['Vegetarian'], lat: 12.9449, lng: 77.5694 },
    { name: 'Nagarjuna Restaurant', rating: 4.5, priceTier: 'Under ₹500', cuisine: 'Spicy Andhra Meals', location: 'Residency Road, Bangalore', tags: ['Non-Vegetarian'], lat: 12.9698, lng: 77.6083 },
    { name: 'Corner House Ice Creams', rating: 4.6, priceTier: 'Under ₹200', cuisine: 'Desserts & Shakes', location: 'Indiranagar, Bangalore', tags: ['Vegetarian'], lat: 12.9784, lng: 77.6408 },
    { name: 'Street Food Lane', rating: 4.3, priceTier: 'Under ₹100', cuisine: 'Gobi Manchurian & Momos', location: 'VV Puram, Bangalore', tags: ['Vegetarian', 'Vegan'], lat: 12.9469, lng: 77.5768 }
  ],
  pondicherry: [
    { name: 'Surguru Veg Restaurant', rating: 4.5, priceTier: 'Under ₹200', cuisine: 'South Indian & Chinese', location: 'Mission Street, Pondicherry', tags: ['Vegetarian'], lat: 11.9366, lng: 79.8294 },
    { name: 'Villa Shanti Cafe', rating: 4.6, priceTier: 'Under ₹500', cuisine: 'French & Italian fusion', location: 'White Town, Pondicherry', tags: ['Non-Vegetarian', 'Vegetarian'], lat: 11.9332, lng: 79.8331 },
    { name: 'Cafe Extasi Pizza', rating: 4.4, priceTier: 'Under ₹200', cuisine: 'Woodfired Pizzas', location: 'Lal Bahadur Shastri Street', tags: ['Non-Vegetarian', 'Vegetarian'], lat: 11.9324, lng: 79.8285 },
    { name: 'Guzman Street Crepes', rating: 4.2, priceTier: 'Under ₹100', cuisine: 'French Crepes & Coffee', location: 'Promenade Beach', tags: ['Vegetarian', 'Vegan'], lat: 11.9312, lng: 79.8354 }
  ]
};

const HOSTEL_DIRECTORY = {
  goa: [
    { name: 'The Hostel Crowd - Jungle Hostel', rating: 4.8, safetyScore: 98, pricePerNight: 650, notes: 'Famous backpacker base in Anjuna. Social events, 24/7 lobby, dynamic keycards, close to beaches.', lat: 15.5842, lng: 73.7461 },
    { name: 'Wanderers Hostel & Co-work', rating: 4.6, safetyScore: 96, pricePerNight: 850, notes: 'Ideal for Digital Nomads. High-speed fiber Wi-Fi, quiet work cabins, free coffee, regular thali dinners.', lat: 15.5684, lng: 73.7548 },
    { name: 'Zostel Goa (Calangute)', rating: 4.7, safetyScore: 94, pricePerNight: 750, notes: 'Clean dorm beds, shared kitchen, security lockers, walking tours.', lat: 15.5412, lng: 73.7661 },
    { name: 'Red Door Hostel Anjuna', rating: 4.3, safetyScore: 90, pricePerNight: 500, notes: 'Cheapest option, massive garden lounge, bar events, scooter rentals on site.', lat: 15.5784, lng: 73.7424 }
  ],
  bangalore: [
    { name: 'Wabi Sabi Backpackers Hostel', rating: 4.7, safetyScore: 97, pricePerNight: 700, notes: 'Quiet and highly secure garden property in Koramangala. Perfect for solo travelers.', lat: 12.9348, lng: 77.6189 },
    { name: 'Zostel Bangalore (Indiranagar)', rating: 4.6, safetyScore: 95, pricePerNight: 900, notes: 'Centralized location in pub capital. Dedicated workstation desks, free tea, great rooftop.', lat: 12.9712, lng: 77.6432 },
    { name: 'Bees Hostel for Solo Travelers', rating: 4.5, safetyScore: 99, pricePerNight: 800, notes: 'Special female-only dorm corridors, camera-secured lockers, very safe neighborhood.', lat: 12.9254, lng: 77.5912 }
  ],
  pondicherry: [
    { name: 'Dune Eco Hostels', rating: 4.6, safetyScore: 96, pricePerNight: 750, notes: 'Peaceful guesthouse with bunk pods. Free water refills, yoga terrace, safe bicycle rentals.', lat: 11.9422, lng: 79.8055 },
    { name: 'Micasa Hostels Puducherry', rating: 4.5, safetyScore: 95, pricePerNight: 600, notes: 'Cozy rooms near the beach. Shared rooftop cafe, active solo traveler circles.', lat: 11.9354, lng: 79.8322 }
  ]
};

const ATTRACTION_DIRECTORY = {
  goa: [
    { name: 'Fort Aguada', rating: 4.5, category: 'Historical', cost: 50, tags: ['History', 'Photography'], lat: 15.4925, lng: 73.7738 },
    { name: 'Anjuna Beach Flea Market', rating: 4.4, category: 'Shopping', cost: 0, tags: ['Flea Market', 'Food Tourism'], lat: 15.5794, lng: 73.7405 },
    { name: 'Dudhsagar Waterfalls', rating: 4.7, category: 'Adventure', cost: 400, tags: ['Mountains', 'Wildlife', 'Hike'], lat: 15.3125, lng: 74.3142 },
    { name: 'Basilica of Bom Jesus', rating: 4.6, category: 'Spiritual', cost: 0, tags: ['Historical', 'Spiritual'], lat: 15.5009, lng: 73.9116 }
  ],
  bangalore: [
    { name: 'Bangalore Palace', rating: 4.5, category: 'Historical', cost: 230, tags: ['Historical', 'Photography'], lat: 12.9982, lng: 77.5921 },
    { name: 'Lalbagh Botanical Garden', rating: 4.4, category: 'Nature', cost: 25, tags: ['Beaches', 'Mountains'], lat: 12.9507, lng: 77.5844 },
    { name: 'Bannerghatta National Park Safari', rating: 4.6, category: 'Wildlife', cost: 350, tags: ['Wildlife', 'Adventure'], lat: 12.7842, lng: 77.5761 }
  ],
  pondicherry: [
    { name: 'Auroville Matrimandir', rating: 4.7, category: 'Spiritual', cost: 0, tags: ['Spiritual', 'Historical'], lat: 12.0069, lng: 79.8105 },
    { name: 'Promenade Beach Walkway', rating: 4.6, category: 'Beaches', cost: 0, tags: ['Beaches', 'Nature'], lat: 11.9312, lng: 79.8354 },
    { name: 'French Quarter Heritage Walk', rating: 4.5, category: 'Historical', cost: 0, tags: ['Historical', 'Food Tourism'], lat: 11.9332, lng: 79.8331 }
  ]
};

/**
 * Helper to dynamically generate fallback data for any custom search string.
 */
const generateDynamicFallbackData = (destination, type) => {
  const cleanDest = destination.split(',')[0].trim();
  const primaryCoord = { lat: 18.0 + Math.random(), lng: 74.0 + Math.random() };

  if (type === 'food') {
    return [
      { name: `The Local Thali Corner, ${cleanDest}`, rating: 4.5, priceTier: 'Under ₹100', cuisine: 'Local Specialties', location: `${cleanDest} Main Street`, tags: ['Vegetarian'], lat: primaryCoord.lat + 0.01, lng: primaryCoord.lng - 0.01 },
      { name: `${cleanDest} Heritage Diner`, rating: 4.6, priceTier: 'Under ₹200', cuisine: 'Traditional Feasts', location: 'Clocktower Bazaar', tags: ['Non-Vegetarian'], lat: primaryCoord.lat - 0.015, lng: primaryCoord.lng + 0.015 },
      { name: `The Nomad's Green Cafe`, rating: 4.4, priceTier: 'Under ₹500', cuisine: 'Salads & Organic Juices', location: 'Quiet Woods Lane', tags: ['Vegan', 'Vegetarian'], lat: primaryCoord.lat + 0.005, lng: primaryCoord.lng - 0.005 }
    ];
  }

  if (type === 'hostel') {
    return [
      { name: `The Nomad Base Hostel, ${cleanDest}`, rating: 4.7, safetyScore: 97, pricePerNight: 680, notes: 'Cozy and social bunk beds, free high-speed Wi-Fi, 24/7 security cameras, lockers.', lat: primaryCoord.lat + 0.01, lng: primaryCoord.lng + 0.01 },
      { name: `Backpacker's Safe Haven`, rating: 4.5, safetyScore: 95, pricePerNight: 550, notes: 'Cheapest bunks. Special keycard security, free morning hot thali, close to transport hubs.', lat: primaryCoord.lat - 0.01, lng: primaryCoord.lng - 0.01 }
    ];
  }

  if (type === 'attraction') {
    return [
      { name: `${cleanDest} Ancient Viewpoint`, rating: 4.6, category: 'Nature', cost: 0, tags: ['Mountains', 'Photography'], lat: primaryCoord.lat + 0.02, lng: primaryCoord.lng + 0.02 },
      { name: `Heritage Museum of ${cleanDest}`, rating: 4.4, category: 'Historical', cost: 80, tags: ['Historical'], lat: primaryCoord.lat - 0.02, lng: primaryCoord.lng - 0.02 }
    ];
  }

  return [];
};

/**
 * @desc    Search restaurants by destination/city with dynamic recommendation scores
 * @route   GET /api/discovery/food
 * @access  Private
 */
const searchFood = async (req, res) => {
  try {
    const { destination, budget, diet } = req.query;

    if (!destination) {
      return res.status(400).json({ success: false, message: 'Please provide a destination' });
    }

    const key = destination.toLowerCase().split(',')[0].trim();
    let sourceList = FOOD_DIRECTORY[key] || generateDynamicFallbackData(destination, 'food');

    // Filter by budget tier
    if (budget) {
      sourceList = sourceList.filter(r => r.priceTier === budget);
    }

    // Filter by diet
    if (diet) {
      sourceList = sourceList.filter(r => r.tags.includes(diet));
    }

    // Run each item through the RecommendationService for personalization
    const userProfile = req.user;
    const processedRestaurants = sourceList.map((rest) => {
      const score = calculateFoodScore(rest, userProfile);
      const aiReason = getAIReason(rest, 'restaurant', userProfile);
      return {
        ...rest,
        recommendationScore: score,
        aiReason,
        distance: `${(Math.random() * 3 + 0.5).toFixed(1)} km` // Simulated distance
      };
    });

    // Sort by recommendationScore desc
    processedRestaurants.sort((a, b) => b.recommendationScore - a.recommendationScore);

    return res.json({
      success: true,
      count: processedRestaurants.length,
      restaurants: processedRestaurants
    });
  } catch (error) {
    console.error(`[Search Food Controller Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Search solo hostels near destination with recommendation scores
 * @route   GET /api/discovery/hostels
 * @access  Private
 */
const searchHostels = async (req, res) => {
  try {
    const { destination, maxPrice } = req.query;

    if (!destination) {
      return res.status(400).json({ success: false, message: 'Please provide a destination' });
    }

    const key = destination.toLowerCase().split(',')[0].trim();
    let sourceList = HOSTEL_DIRECTORY[key] || generateDynamicFallbackData(destination, 'hostel');

    // Filter by max price
    if (maxPrice) {
      sourceList = sourceList.filter(h => h.pricePerNight <= Number(maxPrice));
    }

    // Process through RecommendationService
    const userProfile = req.user;
    const processedHostels = sourceList.map((hostel) => {
      const score = calculateHostelScore(hostel, userProfile);
      const aiReason = getAIReason(hostel, 'hostel', userProfile);
      return {
        ...hostel,
        recommendationScore: score,
        aiReason,
        distance: `${(Math.random() * 2 + 0.3).toFixed(1)} km`,
        amenities: ['24/7 Security', 'Keycard Entry', 'High-Speed Wi-Fi', 'Free Filter Water', 'Scooter Rental']
      };
    });

    processedHostels.sort((a, b) => b.recommendationScore - a.recommendationScore);

    return res.json({
      success: true,
      count: processedHostels.length,
      hostels: processedHostels
    });
  } catch (error) {
    console.error(`[Search Hostels Controller Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Search attractions and calculate suitability matches
 * @route   GET /api/discovery/attractions
 * @access  Private
 */
const searchAttractions = async (req, res) => {
  try {
    const { destination, category } = req.query;

    if (!destination) {
      return res.status(400).json({ success: false, message: 'Please provide a destination' });
    }

    const key = destination.toLowerCase().split(',')[0].trim();
    let sourceList = ATTRACTION_DIRECTORY[key] || generateDynamicFallbackData(destination, 'attraction');

    if (category) {
      sourceList = sourceList.filter(a => a.category?.toLowerCase() === category.toLowerCase());
    }

    const userProfile = req.user;
    const processedAttractions = sourceList.map((attr) => {
      const score = calculateAttractionScore(attr, userProfile);
      const aiReason = getAIReason(attr, 'attraction', userProfile);
      return {
        ...attr,
        recommendationScore: score,
        aiReason,
        distance: `${(Math.random() * 4 + 0.8).toFixed(1)} km`
      };
    });

    processedAttractions.sort((a, b) => b.recommendationScore - a.recommendationScore);

    return res.json({
      success: true,
      count: processedAttractions.length,
      attractions: processedAttractions
    });
  } catch (error) {
    console.error(`[Search Attractions Controller Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  searchFood,
  searchHostels,
  searchAttractions
};
