const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const postRoutes = require('./routes/postRoutes');
const commentRoutes = require('./routes/commentRoutes');
const authRoutes=require('./routes/authRoutes')
const feedbackRoutes=require('./routes/feedbackRoutes')
const app = express();

mongoose.connect('mongodb://localhost:27017/sentiment_dashboard', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api', postRoutes);
app.use('/api', commentRoutes);
app.use('/api/feedback', feedbackRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Express server running at http://localhost:${PORT}`);
});
