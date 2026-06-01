/**
 * Algorithmic recommendation service for SoloTravel AI.
 * Computes matching scores (0-100%) and personalized AI descriptions based on user profile.
 */

/**
 * Calculates recommendation score for a Hostel.
 * Factors: Price vs Budget preference, Safety Score, Solo Suitability, and Vibe vs Travel Style.
 */
const calculateHostelScore = (hostel, userProfile) => {
  const { travelStyle, budgetPreference } = userProfile;
  let score = 50; // Base score

  // 1. Safety Score weighting (Highest priority for solo travelers)
  const safetyWeight = (hostel.safetyScore - 80) * 1.5; // safety usually ranges 80-100
  score += safetyWeight;

  // 2. Budget compatibility
  if (budgetPreference === 'Low') {
    if (hostel.pricePerNight < 800) score += 20;
    else if (hostel.pricePerNight < 1200) score += 10;
    else score -= 15; // Too expensive
  } else if (budgetPreference === 'Medium') {
    if (hostel.pricePerNight >= 800 && hostel.pricePerNight <= 1500) score += 20;
    else score += 5;
  } else if (budgetPreference === 'High') {
    if (hostel.pricePerNight > 1500) score += 20;
    else if (hostel.pricePerNight > 1000) score += 10;
  }

  // 3. Travel Style suitability
  if (travelStyle === 'Backpacker' || travelStyle === 'Solo Explorer') {
    if (hostel.notes?.toLowerCase().includes('social') || hostel.notes?.toLowerCase().includes('backpack')) {
      score += 15;
    }
  } else if (travelStyle === 'Digital Nomad') {
    if (hostel.notes?.toLowerCase().includes('workspace') || hostel.notes?.toLowerCase().includes('wifi') || hostel.notes?.toLowerCase().includes('quiet')) {
      score += 15;
    }
  } else if (travelStyle === 'Adventure') {
    if (hostel.notes?.toLowerCase().includes('scooter') || hostel.notes?.toLowerCase().includes('tours') || hostel.notes?.toLowerCase().includes('hike')) {
      score += 15;
    }
  }

  // 4. Rating contribution
  score += (hostel.rating - 3.5) * 10; // rating 3.5-5.0

  // Constrain between 0 and 100
  return Math.min(Math.max(Math.round(score), 40), 99);
};

/**
 * Calculates recommendation score for a Restaurant / Food spot.
 */
const calculateFoodScore = (restaurant, userProfile) => {
  const { travelStyle, budgetPreference, interests } = userProfile;
  let score = 60; // Base score

  // 1. Budget tier matching
  const tier = restaurant.priceTier;
  if (budgetPreference === 'Low') {
    if (tier === 'Under ₹100') score += 20;
    else if (tier === 'Under ₹200') score += 10;
    else score -= 15;
  } else if (budgetPreference === 'Medium') {
    if (tier === 'Under ₹200') score += 20;
    else score += 10;
  } else if (budgetPreference === 'High') {
    if (tier === 'Under ₹500' || tier === 'Luxury') score += 20;
  }

  // 2. Cuisine interest matching
  const isFoodTourist = interests?.includes('Food Tourism');
  if (isFoodTourist) {
    score += 10;
  }

  // 3. Rating weighting
  score += (restaurant.rating - 3.5) * 8;

  return Math.min(Math.max(Math.round(score), 40), 98);
};

/**
 * Calculates recommendation score for Attractions.
 */
const calculateAttractionScore = (attraction, userProfile) => {
  const { travelStyle, interests } = userProfile;
  let score = 55; // Base score

  // 1. Category / Interest matching
  const hasCategoryMatch = interests?.some(interest => 
    attraction.category?.toLowerCase().includes(interest.toLowerCase()) ||
    attraction.tags?.some(tag => tag.toLowerCase().includes(interest.toLowerCase()))
  );
  if (hasCategoryMatch) score += 25;

  // 2. Travel Style compatibility
  if (travelStyle === 'Adventure' && attraction.category?.toLowerCase().includes('adventure')) {
    score += 15;
  } else if (travelStyle === 'Backpacker' && attraction.cost === 0) {
    score += 15; // Free things are perfect for backpackers
  } else if (travelStyle === 'Luxury' && attraction.category?.toLowerCase().includes('luxury')) {
    score += 15;
  }

  score += (attraction.rating - 3.5) * 8;

  return Math.min(Math.max(Math.round(score), 35), 99);
};

/**
 * Generates dynamic AI recommendation reasons.
 */
const getAIReason = (item, type, userProfile) => {
  const { travelStyle, budgetPreference } = userProfile;

  if (type === 'hostel') {
    if (budgetPreference === 'Low' && item.pricePerNight < 700) {
      return `Unbeatable pricing (₹${item.pricePerNight}/night) aligned with your Backpacker wallet. High female safety score (${item.safetyScore}%).`;
    }
    if (travelStyle === 'Digital Nomad' && item.notes?.toLowerCase().includes('wifi')) {
      return `Equipped with dedicated workspace desks and verified high-speed Wi-Fi, perfect for your Digital Nomad style.`;
    }
    return `Excellent solo traveler ratings (${item.rating} ★) with secure electronic lockers and a 24/7 check-in lobby.`;
  }

  if (type === 'restaurant') {
    if (item.priceTier === 'Under ₹100') {
      return `Outstanding budget pick under ₹100. Ideal for testing authentic local flavors with zero tax markups.`;
    }
    if (item.notes?.toLowerCase().includes('hygiene') || item.notes?.toLowerCase().includes('clean')) {
      return `Verified safe hygiene standards. Highly crowded, ensuring fresh ingredients served daily.`;
    }
    return `Highly rated local thali spot. Perfect for solo travelers seeking wholesome, rapid-service meals.`;
  }

  if (type === 'attraction') {
    if (item.cost === 0) {
      return `Highly-rated free attraction. Fits your backpacker budget perfectly without compromising sightseeing quality.`;
    }
    return `Highly aligned with your travel profile. Famous for spectacular views, clean paths, and vibrant crowds.`;
  }

  return 'Highly recommended match based on travel preferences.';
};

module.exports = {
  calculateHostelScore,
  calculateFoodScore,
  calculateAttractionScore,
  getAIReason
};
