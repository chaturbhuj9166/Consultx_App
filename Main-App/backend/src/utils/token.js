const jwt = require('jsonwebtoken');

const createToken = (user) => {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16) {
    throw new Error('JWT_SECRET must be set and at least 16 characters long');
  }

  return jwt.sign(
    {
      id: user._id.toString(),
      username: user.username,
      displayName: user.displayName
    },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '30d' }
  );
};

module.exports = createToken;
