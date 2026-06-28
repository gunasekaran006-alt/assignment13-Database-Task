const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        // Connects to the URI in the .env file.
       const conn = await mongoose.connect(process.env.atlasPort);
       const hostName = conn.connection.host;
       

       // Logic to determine whether it is Local or Atlas
       let dbMode = "";
        
        if (hostName.includes("localhost") || hostName.includes("127.0.0.1")) {
            dbMode = "Localhost 💻";
        } else if (hostName.includes("mongodb.net")) {
            dbMode = "MongoDB Atlas (Cloud) ☁️";
        } else {
            dbMode = "Unknown Server";
        }
       
       console.log(`✅ MongoDB Connected Successfully to: [ ${dbMode} ]`);
    } catch (error) {
        console.log('❌ MongoDB Connection Error: ', error);
        process.exit(1);
    }
};

module.exports = connectDB;