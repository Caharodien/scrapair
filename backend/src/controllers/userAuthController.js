const userService = require('../services/userService');
const { generateUserToken } = require('../config/userJwt');

/**
 * Business Signup
 */
const businessSignup = (req, res) => {
  try {
    const { businessName, email, password, phone } = req.body;

    // Validation
    if (!businessName || !email || !password || !phone) {
      return res.status(400).json({
        error: 'Missing required fields: businessName, email, password, phone'
      });
    }

    // Register business
    const result = userService.registerBusiness({
      businessName,
      email,
      password,
      phone
    });

    if (result.error) {
      return res.status(400).json({ error: result.error });
    }

    // Generate token
    const token = generateUserToken({
      id: result.id,
      email: result.email,
      businessName: result.businessName,
      type: 'business'
    });

    res.status(201).json({
      message: 'Business registered successfully',
      token: token,
      user: {
        id: result.id,
        businessName: result.businessName,
        email: result.email,
        type: 'business'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Business Login
 */
const businessLogin = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      });
    }

    const business = userService.verifyBusinessCredentials(email, password);

    if (!business) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    const token = generateUserToken({
      id: business.id,
      email: business.email,
      businessName: business.businessName,
      type: 'business'
    });

    res.status(200).json({
      message: 'Login successful',
      token: token,
      user: {
        id: business.id,
        businessName: business.businessName,
        email: business.email,
        type: 'business'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Recycler Signup
 */
const recyclerSignup = (req, res) => {
  try {
    const { companyName, email, password, phone, specialization } = req.body;

    // Validation
    if (!companyName || !email || !password || !phone) {
      return res.status(400).json({
        error: 'Missing required fields: companyName, email, password, phone'
      });
    }

    // Register recycler
    const result = userService.registerRecycler({
      companyName,
      email,
      password,
      phone,
      specialization
    });

    if (result.error) {
      return res.status(400).json({ error: result.error });
    }

    // Generate token
    const token = generateUserToken({
      id: result.id,
      email: result.email,
      companyName: result.companyName,
      type: 'recycler'
    });

    res.status(201).json({
      message: 'Recycler registered successfully',
      token: token,
      user: {
        id: result.id,
        companyName: result.companyName,
        email: result.email,
        type: 'recycler'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

/**
 * Recycler Login
 */
const recyclerLogin = (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      });
    }

    const recycler = userService.verifyRecyclerCredentials(email, password);

    if (!recycler) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    const token = generateUserToken({
      id: recycler.id,
      email: recycler.email,
      companyName: recycler.companyName,
      type: 'recycler'
    });

    res.status(200).json({
      message: 'Login successful',
      token: token,
      user: {
        id: recycler.id,
        companyName: recycler.companyName,
        email: recycler.email,
        type: 'recycler'
      }
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  businessSignup,
  businessLogin,
  recyclerSignup,
  recyclerLogin
};
