const mongoose = require('mongoose');

const TravelJournalSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    trip: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Trip',
      required: true
    },
    title: {
      type: String,
      required: [true, 'Please provide a journal entry title'],
      trim: true
    },
    date: {
      type: Date,
      default: Date.now
    },
    content: {
      type: String,
      required: [true, 'Please provide content for your journal entry']
    },
    photos: {
      type: [String],
      default: []
    },
    privacy: {
      type: String,
      enum: ['Private', 'Public'],
      default: 'Private'
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model('TravelJournal', TravelJournalSchema);
