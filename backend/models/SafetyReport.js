const mongoose = require('mongoose');

const ContactInstitutionSchema = new mongoose.Schema({
  name: { type: String, required: true },
  address: { type: String, default: '' },
  distance: { type: String, default: '' },
  contact: { type: String, default: '' }
});

const SafetyReportSchema = new mongoose.Schema(
  {
    destination: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },
    safetyScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 80
    },
    nightTravelSafety: {
      type: String,
      default: 'Generally safe in tourist hubs. Avoid empty alleys after 11 PM.'
    },
    scamAlerts: {
      type: [String],
      default: []
    },
    travelWarnings: {
      type: [String],
      default: []
    },
    emergencyContacts: {
      police: { type: String, default: '100' },
      ambulance: { type: String, default: '102' },
      fire: { type: String, default: '101' },
      touristHelpline: { type: String, default: '1363' }
    },
    hospitals: [ContactInstitutionSchema],
    policeStations: [ContactInstitutionSchema]
  },
  { timestamps: true }
);

module.exports = mongoose.model('SafetyReport', SafetyReportSchema);
