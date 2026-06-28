const express = require('express');
const router = express.Router();
// Importing controller functions
const { getPosts, addPost, deletePost, updatePost } = require('../controllers/posts.controller.js');

// Defining Routes
router.get('/getPosts', getPosts);
router.post('/addPosts', addPost);
router.delete('/delPosts/:id', deletePost);
router.patch('/post/:id', updatePost);

module.exports = router;