const express = require('express');
const Attendance = require('../models/Attendance');
const auth = require('../middleware/auth');
const asyncHandler = require('../utils/asyncHandler');
const { calculateHours, toDateKey } = require('../utils/dateUtils');

const router = express.Router();

router.post('/punchin', auth, asyncHandler(async (req, res) => {
  const username = req.user.username;
  const now = new Date();
  const date = toDateKey(now);

  const existing = await Attendance.findOne({ username, date });
  if (existing) {
    return res.status(409).json({
      message: existing.status === 'Completed'
        ? 'Attendance already completed for today'
        : 'You are already punched in today',
      attendance: existing
    });
  }

  try {
    const attendance = await Attendance.create({
      username,
      date,
      punchInTime: now,
      status: 'Punched In'
    });

    res.status(201).json({ message: 'Punch in successful', attendance });
  } catch (error) {
    if (error.code === 11000) {
      const attendance = await Attendance.findOne({ username, date });
      return res.status(409).json({ message: 'You are already punched in today', attendance });
    }

    throw error;
  }
}));

router.post('/punchout', auth, asyncHandler(async (req, res) => {
  const username = req.user.username;
  const now = new Date();
  const date = toDateKey(now);

  const attendance = await Attendance.findOne({ username, date });
  if (!attendance) {
    return res.status(404).json({ message: 'Punch in record not found for today' });
  }

  if (attendance.status === 'Completed') {
    return res.status(409).json({ message: 'Attendance already completed for today', attendance });
  }

  attendance.punchOutTime = now;
  attendance.totalHours = calculateHours(attendance.punchInTime, now);
  attendance.status = 'Completed';
  await attendance.save();

  res.json({ message: 'Punch out successful', attendance });
}));

router.get('/attendance-history', auth, asyncHandler(async (req, res) => {
  const username = req.user.username;
  const { month, year } = req.query;
  const query = { username };

  if (month || year) {
    const monthNumber = Number(month);
    const yearNumber = Number(year);

    if (!Number.isInteger(monthNumber) || monthNumber < 1 || monthNumber > 12 || !Number.isInteger(yearNumber)) {
      return res.status(400).json({ message: 'Valid month and year are required' });
    }

    const paddedMonth = String(monthNumber).padStart(2, '0');
    query.date = { $regex: `^${yearNumber}-${paddedMonth}` };
  }

  const records = await Attendance.find(query).sort({ date: -1, punchInTime: -1 });
  res.json({ records });
}));

module.exports = router;
