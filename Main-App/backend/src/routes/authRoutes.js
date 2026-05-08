const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const auth = require('../middleware/auth');
const asyncHandler = require('../utils/asyncHandler');
const createToken = require('../utils/token');
const { validateCredentials } = require('../utils/validators');

const router = express.Router();

const sendSession = (res, user) => {
  const token = createToken(user);

  res.json({
    token,
    user: {
      username: user.username,
      displayName: user.displayName
    }
  });
};

router.post('/register', asyncHandler(async (req, res) => {
  const credentials = validateCredentials(req.body);
  if (credentials.message) {
    return res.status(400).json({ message: credentials.message });
  }

  const existing = await User.findOne({ username: credentials.username });
  if (existing) {
    return res.status(409).json({ message: 'Username already exists. Please sign in.' });
  }

  const passwordHash = await bcrypt.hash(credentials.password, 12);
  const user = await User.create({
    username: credentials.username,
    displayName: credentials.displayName,
    passwordHash
  });

  return sendSession(res.status(201), user);
}));

router.post('/login', asyncHandler(async (req, res) => {
  const credentials = validateCredentials(req.body);
  if (credentials.message) {
    return res.status(400).json({ message: credentials.message });
  }

  const user = await User.findOne({ username: credentials.username });
  if (!user) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  const matches = await bcrypt.compare(credentials.password, user.passwordHash);
  if (!matches) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }

  return sendSession(res, user);
}));

router.get('/me', auth, (req, res) => {
  res.json({
    user: {
      username: req.user.username,
      displayName: req.user.displayName
    }
  });
});

module.exports = router;
