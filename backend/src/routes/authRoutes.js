const express = require('express');
const userAuthController = require('../controllers/userAuthController');

const router = express.Router();

// Business routes
router.post('/business/signup', userAuthController.businessSignup);
router.post('/business/login', userAuthController.businessLogin);

// Recycler routes
router.post('/recycler/signup', userAuthController.recyclerSignup);
router.post('/recycler/login', userAuthController.recyclerLogin);

module.exports = router;
