const express = require('express');
const router = express.Router();
const Post = require('../models/Post');

router.post('/add-post', async (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ error: 'Title is required' });

  const newPost = new Post({ title });
  await newPost.save();
  res.status(201).json({ message: 'Post created', postId: newPost._id });
});

router.get('/posts', async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
});

module.exports = router;
