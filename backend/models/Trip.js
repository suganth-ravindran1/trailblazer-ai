const mongoose = require('mongoose');

const ActivitySchema = new mongoose.Schema({
  timeOfDay: {
    type: String,
    enum: ['Morning', 'Afternoon', 'Evening', 'Night'],
    required: true
  },

  startTime: {
  type: String,
  default: ""
},

endTime: {
  type: String,
  default: ""
},
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    default: ''
  },
  cost: {
    type: Number,
    default: 0
  },
  locationName: {
    type: String,
    default: ''
  },
  coordinates: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 }
  }
});

const DayPlanSchema = new mongoose.Schema({
  dayNumber: {
    type: Number,
    required: true
  },
  date: {
    type: Date
  },
  activities: [ActivitySchema]
});

const SavedPlaceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: {
    type: String,
    enum: ['Attraction', 'Hotel', 'Restaurant', 'Other'],
    default: 'Attraction'
  },
  rating: { type: Number, default: 0 },
  notes: { type: String, default: '' },
  coordinates: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 }
  },
  photoUrl: { type: String, default: '' }
});

const HotelBookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  pricePerNight: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  safetyScore: { type: Number, default: 100 },
  checkInDate: { type: Date },
  checkOutDate: { type: Date },
  coordinates: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 }
  },
  notes: { type: String, default: '' }
});

const RestaurantBookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  priceTier: { type: String, enum: ['Under ₹100', 'Under ₹200', 'Under ₹500', 'Luxury'], default: 'Under ₹200' },
  rating: { type: Number, default: 0 },
  cuisine: { type: String, default: 'Local' },
  location: { type: String, default: '' },
  coordinates: {
    lat: { type: Number, default: 0 },
    lng: { type: Number, default: 0 }
  },
  notes: { type: String, default: '' }
});

const ExpenseSchema = new mongoose.Schema({
  category: {
    type: String,
    enum: ['Food', 'Hotel', 'Transportation', 'Activity', 'Other'],
    required: true
  },
  amount: {
    type: Number,
    required: true,
    min: [0, 'Amount cannot be negative']
  },
  date: {
    type: Date,
    default: Date.now
  },
  description: {
    type: String,
    default: ''
  }
});

const AIRecommendationSchema = new mongoose.Schema({
  title: { type: String, required: true },
  type: { type: String, default: 'Budget Saving' }, // e.g. 'Hotel Swap', 'Transit Change'
  savings: { type: Number, default: 0 },
  description: { type: String, default: '' },
  recommendationScore: { type: Number, default: 85 } // Calculated score (0 - 100)
});

const SoloTravelerInsightSchema = new mongoose.Schema({
  insight: {
    type: String,
    required: true
  }
});

const TripSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please provide a trip title'],
      trim: true
    },
    destination: {
      type: String,
      required: [true, 'Please provide a destination'],
      trim: true
    },
    startDate: {
      type: Date,
      required: [true, 'Please provide a start date']
    },
    endDate: {
      type: Date,
      required: [true, 'Please provide an end date']
    },
    budget: {
      type: Number,
      required: [true, 'Please provide a trip budget'],
      min: [0, 'Budget cannot be negative']
    },
    travelStyle: {
      type: String,
      enum: ['Backpacker', 'Adventure', 'Luxury', 'Digital Nomad', 'Solo Explorer'],
      default: 'Solo Explorer'
    },
    interests: {
      type: [String],
      default: []
    },
    itinerary: [DayPlanSchema],
    savedPlaces: [SavedPlaceSchema],
    hotels: [HotelBookingSchema],
    restaurants: [RestaurantBookingSchema],
    expenses: [ExpenseSchema],
    notes: {
      type: String,
      default: ''
    },
    weatherInfo: {
  type: Object,
  default: {}
},

aiRecommendations: [AIRecommendationSchema],

soloTravelerInsights: [SoloTravelerInsightSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('Trip', TripSchema);
