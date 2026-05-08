const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const validateEnv = require('./config/env');
const authRoutes = require('./routes/authRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');

dotenv.config();
validateEnv();

const app = express();
const port = process.env.PORT || 5000;

app.use(cors({ origin: true }));
app.use(express.json({ limit: '1mb' }));
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'consultx-attendance-api' });
});

app.use('/api', authRoutes);
app.use('/api', attendanceRoutes);

app.use('/api', (req, res) => {
  res.status(404).json({ message: 'API route not found' });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ message: 'Invalid JSON request body' });
  }

  if (err.code === 11000) {
    return res.status(409).json({ message: 'Duplicate record' });
  }

  console.error(err);
  return res.status(err.statusCode || 500).json({
    message: err.message || 'Something went wrong'
  });
});

const startServer = async () => {
  await connectDB();
  app.listen(port, '0.0.0.0', () => {
    console.log(`Attendance API running on http://0.0.0.0:${port}`);
  });
};

startServer();
