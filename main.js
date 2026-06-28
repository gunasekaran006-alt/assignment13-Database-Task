require('dotenv').config();
const express = require('express');

// Importing DB connection and Routes
const connectDB = require('./config/dbConnection.config.js');
const postRoutes = require('./routes/posts.routes.js');

const app = express();

// Middleware to parse JSON
app.use(express.json()); 

// Initialize Database Connection
connectDB();

// Setup Routes (Using the imported routes)
app.use('/', postRoutes);

// Start the Express Server
const port = process.env.port;
app.listen(port, () => {
    console.log(`🚀 Server is running on port ${port}`);
});