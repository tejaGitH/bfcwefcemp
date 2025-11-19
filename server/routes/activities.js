import express from 'express';
import Activity from '../models/Activity.js';

const router = express.Router();

// Get all activities
router.get('/', async (req, res) => {
  try {
    const activities = await Activity.find().sort({ date: -1 });
    res.json(activities);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create a new activity
router.post('/', async (req, res) => {
  const activity = new Activity({
    title: req.body.title,
    description: req.body.description,
    type: req.body.type,
    msmeName: req.body.msmeName,
    date: req.body.date,
    employeeName: req.body.employeeName
  });

  try {
    const newActivity = await activity.save();
    res.status(201).json(newActivity);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

export default router;
