const express = require('express');
const router = express.Router();
const Feedback = require('../models/Feedback');

// Submit feedback
router.post('/add', async (req, res) => {
  try {
    const { username, rating, message } = req.body;
    const feedback = new Feedback({ username, rating, message });
    await feedback.save();
    res.status(201).json({ message: 'Feedback submitted!' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get latest 5 feedbacks
router.get('/recent', async (req, res) => {
  try {
    const feedbacks = await Feedback.find().sort({ createdAt: -1 }).limit(5);
    res.json(feedbacks);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching feedbacks' });
  }
});

module.exports = router;
