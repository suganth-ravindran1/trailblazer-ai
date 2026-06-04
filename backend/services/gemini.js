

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

  // Using local Ollama. No Gemini API key required.

  try {
    // Initialize the Gemini AI client
    // Note: Depending on SDK version, we initialize either with new GoogleGenAI or direct fetch.
    // Let's implement a direct HTTP POST request to the Gemini API endpoint.
    // This is 100% resilient and avoids any local SDK version mismatch issues!
    const axios = require('axios');
    const models = await axios.get(
  "https://openrouter.ai/api/v1/models"
);

console.log(
  models.data.data
    .filter(m =>
      m.id.toLowerCase().includes("gemma")
    )
    .map(m => m.id)
);
   
const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;
   console.log("API KEY EXISTS:", !!OPENROUTER_API_KEY);

  const prompt = `
Return ONLY valid JSON.

Generate EXACTLY ${diffDays} itinerary days.

CRITICAL RULES:

Use only real attractions and landmarks.

2.No food, restaurant, cafe or hotel activities in itinerary.

4. Generate EXACTLY 4 activities per day:
- Morning attraction
- Afternoon attraction
- Evening attraction
- Night attraction



7. Activities must be realistic and located in the destination city.

8. 

10. Output valid JSON only.
Each day must contain ONLY sightseeing, attractions, experiences, landmarks, parks, museums, beaches, shopping streets, cultural places or entertainment places.
Do not invent place names.
TRAVEL OPTIMIZATION RULES:
Group nearby attractions together and minimize travel time.
6. Assume traveler uses public transport and walking whenever possible.

Avoid repeating attractions across days.
Generate 3 soloTravelerInsights.

Examples:
- Safest areas at night
- Common tourist scams
- Public transport tips
- Best time to visit attractions
- Solo traveler safety advice

The itinerary should focus on attractions and experiences, not meals.

Also generate:
- 5 restaurants
- 3 budget recommendations

- 3 solo traveler insights
Restaurant priceTier:
- Under ₹100
- Under ₹200
- Under ₹500
- Luxury

Each activity must contain:
- startTime
- endTime
- title
- description
- cost

JSON format:
{
  "itinerary": [],
  "restaurants": [],
  "aiRecommendations": [],
  "soloTravelerInsights": []
}
Destination: ${destination}
Budget: ${budget}
Travel Style: ${travelStyle}
Duration: ${diffDays} days


Return JSON only.
`;
  console.log("KEY LENGTH:", OPENROUTER_API_KEY.length);

console.log("KEY STARTS WITH:", OPENROUTER_API_KEY.substring(0, 10));
 const response = await axios.post(
  "https://openrouter.ai/api/v1/chat/completions",
  {
    model: "google/gemma-4-31b-it",
    messages: [
      {
        role: "user",
        content: prompt
      }
    ]
  },
  {
   headers: {
  Authorization: `Bearer ${OPENROUTER_API_KEY}`,
  "Content-Type": "application/json"
},
    timeout: 180000
  }
);
console.log("=================================");
console.log("OPENROUTER RAW RESPONSE");
console.log("=================================");

console.log(JSON.stringify(response.data, null, 2));

console.log("=================================");
const rawText =
response.data.choices[0].message.content;
console.log("OLLAMA RESPONSE:");
console.log(rawText);
    if (rawText) {
     let parsedData;
     try {
  const cleanedText = rawText
  .replace(/```json/g, "")
  .replace(/```/g, "")
  .trim();

console.log("CLEANED TEXT:");
console.log(cleanedText);

const start = cleanedText.indexOf("{");
const end = cleanedText.lastIndexOf("}");

const jsonText = cleanedText.substring(start, end + 1);

const fixedText = jsonText
  .replace(/,\s*]/g, "]")
  .replace(/,\s*}/g, "}");

console.log("FIXED TEXT:");
console.log(fixedText);

parsedData = JSON.parse(fixedText);

parsedData.restaurants = parsedData.restaurants || [];
parsedData.soloTravelerInsights =
parsedData.soloTravelerInsights || [];

const validTiers = [
  "Under ₹100",
  "Under ₹200",
  "Under ₹500",
  "Luxury"
];

parsedData.restaurants.forEach(r => {

  if (r.priceTier === "Mid Range") {
    r.priceTier = "Under ₹500";
  }

  if (r.priceTier === "Budget") {
    r.priceTier = "Under ₹200";
  }

  if (r.priceTier === "Cheap") {
    r.priceTier = "Under ₹100";
  }

  if (r.priceTier === "Over ₹500") {
    r.priceTier = "Luxury";
  }

  if (!validTiers.includes(r.priceTier)) {
    r.priceTier = "Under ₹200";
  }
});

parsedData.itinerary?.forEach((day, dayIndex) => {

  day.dayNumber = day.dayNumber || day.day || (dayIndex + 1);

  day.activities?.forEach((activity, actIndex) => {

    const slots = [
      "Morning",
      "Afternoon",
      "Evening",
      "Night"
    ];

    if (!activity.timeOfDay) {
      activity.timeOfDay = slots[actIndex];
    }

    if (typeof activity.cost === "string") {
      activity.cost =
        parseInt(activity.cost.replace(/\D/g, "")) || 0;
    }

  });

});
parsedData.aiRecommendations = parsedData.aiRecommendations || [];
parsedData.soloTravelerInsights =
  parsedData.soloTravelerInsights || [];
parsedData.aiRecommendations.forEach(rec => {
  rec.title = rec.title || "Travel Tip";
  rec.type = rec.type || "Budget Saving";
  rec.description = rec.description || "";
  rec.recommendationScore = rec.recommendationScore || 85;
});

  console.log(
    JSON.stringify(parsedData, null, 2)
  );

  console.log(
    "Days Generated:",
    parsedData.itinerary?.length
  );

} catch (err) {
  console.log(JSON.stringify(error.response?.data, null, 2));
  console.log("Status:", error.response?.status);

console.log(
  "Error Data:",
  JSON.stringify(error.response?.data, null, 2)
);
  
  console.log("Llama returned invalid JSON");
console.log("RETURNING FALLBACK DATA");

  return generateFallbackItinerary(
    destination,
    budget,
    diffDays,
    travelStyle,
    interests,
    sDate
  );
}
      // Adjust dates dynamically
      if (parsedData.itinerary) {
  parsedData.itinerary.forEach((day, index) => {
    const current = new Date(sDate);
    current.setDate(sDate.getDate() + index);
    day.date = current;
  });
}

console.log("RESTAURANTS:");
console.log(JSON.stringify(parsedData.restaurants, null, 2));

console.log("AI RECOMMENDATIONS:");
console.log(JSON.stringify(parsedData.aiRecommendations, null, 2));

console.log("SOLO INSIGHTS:");
console.log(
  JSON.stringify(
    parsedData.soloTravelerInsights,
    null,
    2
  )
);

console.log("SOLO TRAVELER INSIGHTS:");
console.log(JSON.stringify(parsedData.soloTravelerInsights, null, 2));

console.log("RETURNING AI DATA");

return parsedData;
    }
    
    throw new Error('Empty response from Gemini API');
  } catch (error) {
    console.log("Status:", error.response?.status);
    console.log("Error Data:", error.response?.data);
    
    console.error('[Gemini Service] Gemini AI call failed. Falling back to local planner. Error:', error.message);
    
    console.log("RETURNING FALLBACK DATA");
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
