const { GoogleGenAI } = require('@google/generative-ai');

/**
 * Service to interface with Google Gemini AI API.
 * Includes graceful, high-fidelity local fallback planners for immediate demonstration.
 */
const generateItineraryAI = async (tripData) => {
  const { destination, budget, startDate, endDate, travelStyle, interests } = tripData;
  
  // Calculate days
  const sDate = new Date(startDate);
  const eDate = new Date(endDate);
  const diffDays = Math.ceil(Math.abs(eDate - sDate) / (1000 * 60 * 60 * 24)) + 1;

  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    console.warn('[Gemini Service] GEMINI_API_KEY is not configured. Running high-fidelity local fallback planner.');
    return generateFallbackItinerary(destination, budget, diffDays, travelStyle, interests, sDate);
  }

  try {
    // Initialize the Gemini AI client
    // Note: Depending on SDK version, we initialize either with new GoogleGenAI or direct fetch.
    // Let's implement a direct HTTP POST request to the Gemini API endpoint.
    // This is 100% resilient and avoids any local SDK version mismatch issues!
    const axios = require('axios');
    const model = 'gemini-1.5-flash'; // Optimized for speed and JSON structure
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const prompt = `You are SoloTravel AI, an elite AI travel concierge specializing in budget-friendly, safe, and personalized plans for solo travelers.
Generate a structured trip-centric travel plan for a solo traveler with these details:
- Destination: ${destination}
- Budget: ₹${budget}
- Travel Style: ${travelStyle}
- Interests: ${interests.join(', ') || 'Exploration'}
- Duration: ${diffDays} days (starting ${sDate.toDateString()})

Respond strictly with a valid JSON object matching the schema below. Do not include markdown code block syntax (like \`\`\`json) or any explanation text outside the JSON. Return only the JSON.

JSON Schema to return:
{
  "itinerary": [
    {
      "dayNumber": 1,
      "date": "2026-06-15",
      "activities": [
        {
          "timeOfDay": "Morning",
          "title": "Activity name",
          "description": "Short budget/safety tip",
          "cost": 150,
          "locationName": "Specific attraction name",
          "coordinates": { "lat": 15.49, "lng": 73.82 }
        }
      ]
    }
  ],
  "hotels": [
    {
      "name": "Hostel/Guesthouse name",
      "pricePerNight": 800,
      "rating": 4.6,
      "safetyScore": 95,
      "notes": "Why it fits solo backpackers",
      "coordinates": { "lat": 15.49, "lng": 73.82 }
    }
  ],
  "restaurants": [
    {
      "name": "Local street food/cafe name",
      "priceTier": "Under ₹100",
      "rating": 4.5,
      "cuisine": "Local flavor",
      "location": "Address area",
      "notes": "Safety/hygiene note",
      "coordinates": { "lat": 15.49, "lng": 73.82 }
    }
  ],
  "aiRecommendations": [
    {
      "title": "Use public bus",
      "type": "Budget Saving",
      "savings": 500,
      "description": "Local transport recommendation details",
      "recommendationScore": 92
    }
  ]
}

Rules:
1. "timeOfDay" MUST be one of: 'Morning', 'Afternoon', 'Evening', 'Night'.
2. Budget-focused: hotels and food should reflect a ₹${budget} total budget (e.g. hostels under ₹1000/night for backpacking).
3. Highly realistic coordinates matching the geography of ${destination}.
4. Keep JSON formatted clean.`;

    const response = await axios.post(url, {
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    }, {
      headers: { 'Content-Type': 'application/json' },
      timeout: 15000 // 15s timeout
    });

    const rawText = response.data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (rawText) {
      const parsedData = JSON.parse(rawText.trim());
      // Adjust dates dynamically
      if (parsedData.itinerary) {
        parsedData.itinerary.forEach((day, index) => {
          const current = new Date(sDate);
          current.setDate(sDate.getDate() + index);
          day.date = current;
        });
      }
      return parsedData;
    }
    
    throw new Error('Empty response from Gemini API');
  } catch (error) {
    console.error('[Gemini Service] Gemini AI call failed. Falling back to local planner. Error:', error.message);
    return generateFallbackItinerary(destination, budget, diffDays, travelStyle, interests, sDate);
  }
};

/**
 * Rich algorithmic local fallback itinerary planner.
 * Generates beautiful, highly realistic travel itineraries for the UI instantly.
 */
const generateFallbackItinerary = (destination, budget, days, travelStyle, interests, startDate) => {
  console.log(`[Local Fallback Planner] Generating high-fidelity fallback plan for: ${destination}`);
  
  // Custom mock data templates based on popular solo traveler destinations
  const destLower = destination.toLowerCase();
  
  let primaryCoord = { lat: 15.4989, lng: 73.8278 }; // Panaji, Goa
  if (destLower.includes('bangalore') || destLower.includes('bengaluru')) {
    primaryCoord = { lat: 12.9716, lng: 77.5946 };
  } else if (destLower.includes('pondicherry') || destLower.includes('puducherry')) {
    primaryCoord = { lat: 11.9416, lng: 79.8083 };
  } else if (destLower.includes('mumbai') || destLower.includes('bombay')) {
    primaryCoord = { lat: 19.0760, lng: 72.8777 };
  } else if (destLower.includes('delhi')) {
    primaryCoord = { lat: 28.7041, lng: 77.1025 };
  }

  // 1. Build Day-by-Day timeline
  const itinerary = [];
  const activitiesPool = [
    {
      Morning: { title: 'Local Heritage Walk', desc: 'Explore historical sites. Super safe morning hours.', cost: 50, loc: 'Historic Sector' },
      Afternoon: { title: 'Local Art Cafe Visit', desc: 'Indulge in budget beverages, check out solo travel journals.', cost: 200, loc: 'French Lane Cafe' },
      Evening: { title: 'Watch Sunset at Promenade', desc: 'Walk by the sea breeze, meet fellow travelers.', cost: 0, loc: 'Promenade/Beach' },
      Night: { title: 'Local Food Street Dinner', desc: 'Taste iconic food under ₹100. Busy and fully illuminated.', cost: 90, loc: 'Night Food Bazaar' }
    },
    {
      Morning: { title: 'Scenic Ocean Scooter Ride', desc: 'Rent a scooter (₹350/day) to visit remote lookouts.', cost: 350, loc: 'Coastal Highway' },
      Afternoon: { title: 'Hidden Cove Beach Swim', desc: 'Lesser crowded beach. Keep belongings secure.', cost: 0, loc: 'Hidden Gems Beach' },
      Evening: { title: 'Street Souvenir Shopping', desc: 'Bargain aggressively! Buy local tea or crafts.', cost: 150, loc: 'Weekend Flea Market' },
      Night: { title: 'Hostel BBQ & Social Night', desc: 'Interactive icebreakers with backpackers.', cost: 250, loc: 'Social Hostel Lounge' }
    },
    {
      Morning: { title: 'Sacred Temples & Churches', desc: 'Discover quiet spiritual architecture. Respect dress codes.', cost: 20, loc: 'Old Town Shrine' },
      Afternoon: { title: 'Traditional Lunch feast', desc: 'Hefty local thali meal under ₹150. Extremely filling.', cost: 120, loc: 'Bhojanalaya Kitchen' },
      Evening: { title: 'Museum & Photography Tour', desc: 'Learn local history. Keep camera straps secure.', cost: 80, loc: 'Cultural Gallery' },
      Night: { title: 'Cozy Acoustic Cafe Music', desc: 'Live unplugged tracks. Enjoy safe, friendly hosts.', cost: 180, loc: 'Waves Acoustic Cafe' }
    }
  ];

  for (let i = 1; i <= days; i++) {
    const dayDate = new Date(startDate);
    dayDate.setDate(startDate.getDate() + (i - 1));

    // Rotate or fallback activities from pool
    const pool = activitiesPool[(i - 1) % activitiesPool.length];
    const activities = Object.keys(pool).map((time) => ({
      timeOfDay: time,
      title: `${pool[time].title} in ${destination.split(',')[0]}`,
      description: pool[time].desc,
      cost: pool[time].cost,
      locationName: pool[time].loc,
      coordinates: {
        lat: primaryCoord.lat + (Math.random() - 0.5) * 0.05,
        lng: primaryCoord.lng + (Math.random() - 0.5) * 0.05
      }
    }));

    itinerary.push({
      dayNumber: i,
      date: dayDate,
      activities
    });
  }

  // 2. Build Hostels matching total budget
  const priceMultiplier = travelStyle === 'Luxury' ? 3.5 : travelStyle === 'Adventure' ? 1.5 : 1.0;
  const hotels = [
    {
      name: `The Solo Nest Hostel, ${destination.split(',')[0]}`,
      pricePerNight: Math.round(750 * priceMultiplier),
      rating: 4.8,
      safetyScore: 98,
      notes: 'Ranked #1 for solo female safety. Features 24/7 security, dynamic keycards, and a very active social group.',
      coordinates: { lat: primaryCoord.lat + 0.01, lng: primaryCoord.lng - 0.01 }
    },
    {
      name: `Backpacker Backpack Dorms, ${destination.split(',')[0]}`,
      pricePerNight: Math.round(550 * priceMultiplier),
      rating: 4.5,
      safetyScore: 92,
      notes: 'Super cheap individual curtain pods. Clean laundry, free filter water, and scooter rentals.',
      coordinates: { lat: primaryCoord.lat - 0.02, lng: primaryCoord.lng + 0.02 }
    }
  ];

  // 3. Build Restaurants under budget filters
  const restaurants = [
    {
      name: `Solo Spice Diner, ${destination.split(',')[0]}`,
      priceTier: 'Under ₹200',
      rating: 4.6,
      cuisine: 'Traditional Veg/Non-Veg Thalis',
      location: 'Main Bazaar Road',
      notes: 'Extremely popular with solo travelers. Friendly family hosts, clean tables, unlimited rice refills.',
      coordinates: { lat: primaryCoord.lat + 0.015, lng: primaryCoord.lng + 0.01 }
    },
    {
      name: `The Wanderer's Brew & Chai`,
      priceTier: 'Under ₹100',
      rating: 4.4,
      cuisine: 'Local Street snacks & Filter Coffee',
      location: 'Beachside Alley',
      notes: 'Snack spots open till late night. Try their buttered buns and ginger tea.',
      coordinates: { lat: primaryCoord.lat - 0.01, lng: primaryCoord.lng + 0.005 }
    }
  ];

  // 4. Build AI recommendations
  const aiRecommendations = [
    {
      title: 'Swap Taxi for Shared Bus',
      type: 'Budget Saving',
      savings: days * 450,
      description: 'Taking the government transit shuttle from the main hub saves massive cash compared to tourist taxis.',
      recommendationScore: 96
    },
    {
      title: 'Hostel Social Dinner Event',
      type: 'Meal Saving',
      savings: 200,
      description: 'Opt-in for the hostel shared kitchen thali event tonight. Unlimited food at half the street price.',
      recommendationScore: 89
    }
  ];

  return {
    itinerary,
    hotels,
    restaurants,
    aiRecommendations,
    weatherInfo: {
      temperature: 28,
      condition: 'Sunny & Perfect for Hiking',
      advice: 'Dry weather expected. Wear sunscreen and carry a steel water bottle.'
    }
  };
};

module.exports = { generateItineraryAI };
