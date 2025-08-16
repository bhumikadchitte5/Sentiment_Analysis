// routes/commentRoutes.js
const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const csvParser = require('csv-parser');
const Comment = require('../models/Comment');

const upload = multer({ dest: 'uploads/' });

router.post('/upload-comments', upload.single('file'), async (req, res) => {
  const postId = req.body.postId;
  const file = req.file;

  if (!postId || !file) return res.status(400).json({ error: 'Missing data' });

  const ext = path.extname(file.originalname);

  const comments = [];

  const saveComments = async () => {
    if (comments.length) {
      await Comment.insertMany(comments.map(text => ({ postId, text })));
      res.status(200).json({ message: 'Comments saved successfully' });
    } else {
      res.status(400).json({ error: 'No valid comments found in file' });
    }
  };

  if (ext === '.txt') {
    const lines = fs.readFileSync(file.path, 'utf-8').split('\n');
    lines.forEach(line => {
      if (line.trim()) comments.push(line.trim());
    });
    await saveComments();
  } else if (ext === '.csv') {
    fs.createReadStream(file.path)
      .pipe(csvParser())
      .on('data', (row) => {
        const firstColumn = Object.values(row)[0];
        if (firstColumn?.trim()) comments.push(firstColumn.trim());
      })
      .on('end', async () => {
        await saveComments();
      });
  } else {
    return res.status(400).json({ error: 'Only .txt and .csv supported' });
  }
});

router.get('/comments/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId });
    res.json(comments.map(c => c.text));
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch comments' });
  }
});
module.exports = router;
