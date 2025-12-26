const express = require('express');
const Comment = require('../models/Comment');
const Like = require('../models/Like');
const Follow = require('../models/Follow');
const router = express.Router();

// Add comment
router.post('/comment', async (req, res) => {
  try {
    const { postId, userId, content } = req.body;
    const comment = new Comment({ postId, userId, content });
    await comment.save();
    res.status(201).json(comment);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get post comments
router.get('/comments/:postId', async (req, res) => {
  try {
    const comments = await Comment.find({ postId: req.params.postId }).populate('userId');
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete comment
router.delete('/comment/:id', async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Comment deleted' });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Toggle like
router.post('/like', async (req, res) => {
  try {
    const { postId, userId } = req.body;
    const existingLike = await Like.findOne({ postId, userId });
    
    if (existingLike) {
      await Like.findByIdAndDelete(existingLike._id);
      res.json({ message: 'Like removed' });
    } else {
      const like = new Like({ postId, userId });
      await like.save();
      res.status(201).json(like);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get likes count
router.get('/likes/:postId', async (req, res) => {
  try {
    const count = await Like.countDocuments({ postId: req.params.postId });
    res.json({ count });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Toggle follow
router.post('/follow', async (req, res) => {
  try {
    const { followerId, followingId } = req.body;
    const existingFollow = await Follow.findOne({ followerId, followingId });
    
    if (existingFollow) {
      await Follow.findByIdAndDelete(existingFollow._id);
      res.json({ message: 'Unfollow' });
    } else {
      const follow = new Follow({ followerId, followingId });
      await follow.save();
      res.status(201).json(follow);
    }
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;
