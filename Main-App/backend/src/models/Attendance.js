const mongoose = require('mongoose');

const attendanceSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      index: true
    },
    date: {
      type: String,
      required: true,
      index: true
    },
    punchInTime: {
      type: Date,
      required: true
    },
    punchOutTime: {
      type: Date,
      default: null
    },
    totalHours: {
      type: Number,
      default: 0
    },
    status: {
      type: String,
      enum: ['Punched In', 'Completed'],
      default: 'Punched In'
    }
  },
  { timestamps: true }
);

attendanceSchema.index({ username: 1, date: 1 }, { unique: true });

module.exports = mongoose.model('Attendance', attendanceSchema);
