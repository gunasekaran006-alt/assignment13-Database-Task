const mongoose = require('mongoose');

// Creating Schema
const postSchema = new mongoose.Schema({
    title: String,
    content: String,
});

// Exporting Model
module.exports = mongoose.model('Post', postSchema);