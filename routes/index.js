const express = require('express');
const path = require('path');
const auth = require('http-auth');
const router = express.Router();
const { check, validationResult } = require('express-validator');
const mongoose = require('mongoose');
const Registration = require('../models/Registration'); // directly import the model

// HTTP Basic Auth setup
const basic = auth.basic({
  realm: 'Protected Area',
  file: path.join(__dirname, '..', 'users.htpasswd'), // users.htpasswd at project root
});

// Route to render form (assuming you have form.pug)
router.get('/', (req, res) => {
  res.render('form');
});

// Handle form submission and save to DB
router.post(
  '/register',
  [
    check('name').trim().notEmpty().withMessage('Name is required'),
    check('email').trim().isEmail().withMessage('Valid email is required'),
  ],
  async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.render('form', { errors: errors.array(), data: req.body });
    }

    try {
      const registration = new Registration({
        name: req.body.name,
        email: req.body.email,
      });
      await registration.save();
      res.render('thankyou'); // or show success message
    } catch (err) {
      console.error(err);
      res.render('form', {
        errors: [{ msg: 'Failed to save registration' }],
        data: req.body,
      });
    }
  }
);

// Protected route: list all registrations

function protect(req, res, next) {
  basic.check(req, res, (req, res) => {
    next();
  });
}
router.get(
  '/registrations',
  protect,
  async (req, res) => {
    try {
      const registrations = await Registration.find({}).lean();
      res.render('index', { registrations });
    } catch (err) {
      console.error(err);
      res.render('index', { registrations: [], error: 'Unable to fetch registrations' });
    }
  }
);

module.exports = router;
