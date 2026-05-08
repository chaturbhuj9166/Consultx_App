const toDateKey = (date = new Date()) => {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Indianapolis',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(date);
};

const calculateHours = (start, end) => {
  const diffMs = new Date(end).getTime() - new Date(start).getTime();
  return Math.max(Number((diffMs / (1000 * 60 * 60)).toFixed(2)), 0);
};

module.exports = {
  toDateKey,
  calculateHours
};
