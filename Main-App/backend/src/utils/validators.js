const normalizeUsername = (value = '') => value.trim().toLowerCase();

const validateCredentials = ({ username, password }) => {
  const cleanUsername = normalizeUsername(username);

  if (!cleanUsername) {
    return { message: 'Username is required' };
  }

  if (!password || String(password).length < 4) {
    return { message: 'Password must be at least 4 characters' };
  }

  return {
    username: cleanUsername,
    displayName: String(username).trim(),
    password: String(password)
  };
};

module.exports = {
  normalizeUsername,
  validateCredentials
};
