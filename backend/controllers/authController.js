const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Helper to generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'solotravel_ai_super_secret_jwt_key_2026', {
    expiresIn: '30d'
  });
};

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const registerUser = async (req, res) => {
  try {
    const { name, email, password, country, age, travelStyle, interests, budgetPreference } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide name, email and password' });
    }

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(400).json({ success: false, message: 'User with this email already exists' });
    }

    // Create user
    const user = await User.create({
      name,
      email,
      password,
      country,
      age: age || 25,
      travelStyle: travelStyle || 'Solo Explorer',
      interests: interests || [],
      budgetPreference: budgetPreference || 'Medium'
    });

    if (user) {
      return res.status(201).json({
        success: true,
        token: generateToken(user._id),
        user: {
          _id: user._id,
          name: user.name,
          email: user.email,
          country: user.country,
          age: user.age,
          travelStyle: user.travelStyle,
          interests: user.interests,
          budgetPreference: user.budgetPreference
        }
      });
    } else {
      return res.status(400).json({ success: false, message: 'Failed to create user' });
    }
  } catch (error) {
    console.error(`[Register Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Authenticate a user
 * @route   POST /api/auth/login
 * @access  Public
 */
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: 'Please provide email and password' });
    }

    // Check for user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    // Check password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid email or password' });
    }

    return res.json({
      success: true,
      token: generateToken(user._id),
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        country: user.country,
        age: user.age,
        travelStyle: user.travelStyle,
        interests: user.interests,
        budgetPreference: user.budgetPreference
      }
    });
  } catch (error) {
    console.error(`[Login Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Get user profile details
 * @route   GET /api/auth/profile
 * @access  Private
 */
const getUserProfile = async (req, res) => {
  try {
    // req.user has already been set by the auth middleware
    return res.json({
      success: true,
      user: req.user
    });
  } catch (error) {
    console.error(`[Profile Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

/**
 * @desc    Update user profile details
 * @route   PUT /api/auth/profile
 * @access  Private
 */
const updateUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (user) {
      user.name = req.body.name || user.name;
      user.country = req.body.country !== undefined ? req.body.country : user.country;
      user.age = req.body.age || user.age;
      user.travelStyle = req.body.travelStyle || user.travelStyle;
      user.interests = req.body.interests || user.interests;
      user.budgetPreference = req.body.budgetPreference || user.budgetPreference;

      if (req.body.password) {
        user.password = req.body.password;
      }

      const updatedUser = await user.save();

      return res.json({
        success: true,
        user: {
          _id: updatedUser._id,
          name: updatedUser.name,
          email: updatedUser.email,
          country: updatedUser.country,
          age: updatedUser.age,
          travelStyle: updatedUser.travelStyle,
          interests: updatedUser.interests,
          budgetPreference: updatedUser.budgetPreference
        }
      });
    } else {
      return res.status(404).json({ success: false, message: 'User not found' });
    }
  } catch (error) {
    console.error(`[Profile Update Error] ${error.message}`);
    return res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  registerUser,
  loginUser,
  getUserProfile,
  updateUserProfile
};
