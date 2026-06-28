const Post = require('../models/posts.model.js');

// i) GET all posts
const getPosts = async (req, res) => {
    try {
        const posts = await Post.find(); 
        res.status(200).json(posts);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// ii) POST - Add a new post using save()
const addPost = async (req, res) => {
    try {
        // 1. First, a new Post object must be created using the data.
        const newPost = new Post({
            title: req.body.title,
            content: req.body.content
        }); 

        // 2. Then, you need to save it to the database using the save() command.
        const savedPost = await newPost.save();
        
        res.status(201).json({ message: "Post added successfully", data: savedPost });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// iii) DELETE - Delete a post by ID
const deletePost = async (req, res) => {
    try {
        const deletedPost = await Post.findByIdAndDelete(req.params.id); 
        if (!deletedPost) return res.status(404).json({ message: "Post not found" });
        res.status(200).json({ message: "Post deleted successfully", data: deletedPost });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// iv) PATCH - Update a post by ID
const updatePost = async (req, res) => {
    try {
        const updatedPost = await Post.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true } 
        );
        if (!updatedPost) return res.status(404).json({ message: "Post not found" });
        res.status(200).json({ message: "Post updated successfully", data: updatedPost });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getPosts, addPost, deletePost, updatePost };