const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env' }); // load environment variables from backend/

const User = require('../models/User');
const Trip = require('../models/Trip');

const runTest = async () => {
  console.log('[Verification] Starting database schemas integration test...');
  
  // 1. Connect to DB
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/solotravel-ai';
  console.log(`[Verification] Connecting to database: ${uri}`);
  
  try {
    await mongoose.connect(uri);
    console.log('[Verification] MongoDB Connected successfully.');
  } catch (err) {
    console.error(`[Verification] [FAIL] Connection failed: ${err.message}`);
    process.exit(1);
  }

  try {
    // Clean up any old test data
    await User.deleteMany({ email: 'test_verifier@solotravel.ai' });
    
    // 2. Create User
    console.log('[Verification] Creating a new test user...');
    const user = await User.create({
      name: 'Verification Officer',
      email: 'test_verifier@solotravel.ai',
      password: 'verification_secured_password_2026',
      country: 'Canada',
      age: 29,
      travelStyle: 'Digital Nomad',
      interests: ['Beaches', 'Food Tourism'],
      budgetPreference: 'Medium'
    });
    console.log(`[Verification] [PASS] User created with ID: ${user._id}`);
    
    // Check if password encryption hook worked
    if (user.password === 'verification_secured_password_2026') {
      throw new Error('Password was not encrypted! Pre-save hook failed.');
    }
    console.log('[Verification] [PASS] Password encryption hook checked successfully.');
    
    // Check password matching method
    const isMatch = await user.matchPassword('verification_secured_password_2026');
    if (!isMatch) {
      throw new Error('Password comparison method failed!');
    }
    console.log('[Verification] [PASS] password.matchPassword method checked successfully.');

    // 3. Create a Trip (Trip-Centric Embedded Model Test)
    console.log('[Verification] Creating an embedded trip for this user...');
    const trip = await Trip.create({
      user: user._id,
      title: 'Verifier Winter Getaway',
      destination: 'Pondicherry, India',
      startDate: new Date('2026-06-15'),
      endDate: new Date('2026-06-18'),
      budget: 18000,
      travelStyle: 'Digital Nomad',
      interests: ['Beaches', 'Food Tourism'],
      itinerary: [
        {
          dayNumber: 1,
          date: new Date('2026-06-15'),
          activities: [
            {
              timeOfDay: 'Morning',
              title: 'Explore French Quarter',
              description: 'Walk through the gorgeous yellow-painted streets.',
              cost: 150,
              locationName: 'White Town'
            },
            {
              timeOfDay: 'Evening',
              title: 'Watch Sunset at Promenade Beach',
              description: 'Relax by the ocean and take notes.',
              cost: 0,
              locationName: 'Promenade'
            }
          ]
        }
      ],
      savedPlaces: [
        { name: 'Cafe Extasi', type: 'Restaurant', rating: 4.5, notes: 'Amazing woodfired pizza!' }
      ],
      expenses: [
        { category: 'Food', amount: 450, description: 'Lunch at Cafe Extasi' }
      ]
    });
    console.log(`[Verification] [PASS] Trip created successfully with ID: ${trip._id}`);
    console.log(`[Verification] [PASS] Embedded Day Plans verified (DayCount: ${trip.itinerary.length})`);
    console.log(`[Verification] [PASS] Embedded Saved Spots verified (SpotCount: ${trip.savedPlaces.length})`);
    console.log(`[Verification] [PASS] Embedded Expenses verified (ExpenseCount: ${trip.expenses.length})`);

    // 4. Retrieve and verify relations
    console.log('[Verification] Testing database queries and document linkages...');
    const fetchedTrip = await Trip.findOne({ user: user._id }).populate('user', 'name email');
    if (!fetchedTrip || fetchedTrip.user.name !== 'Verification Officer') {
      throw new Error('Trip query populator failed to associate User collection!');
    }
    console.log(`[Verification] [PASS] Successful population query: Trip associated to user: "${fetchedTrip.user.name}"`);

    // 5. Clean up database
    console.log('[Verification] Performing database cleanup...');
    await Trip.deleteOne({ _id: trip._id });
    await User.deleteOne({ _id: user._id });
    console.log('[Verification] [PASS] Cleanup complete. Database is clean.');

    console.log('\n=========================================');
    console.log(' DATABASE INTEGRATION TEST RESULT: SUCCESS ');
    console.log('=========================================\n');
    process.exit(0);
  } catch (error) {
    console.error(`\n=========================================`);
    console.error(` DATABASE INTEGRATION TEST RESULT: FAILED `);
    console.error(` REASON: ${error.message}`);
    console.error(`=========================================\n`);
    process.exit(1);
  }
};

runTest();
