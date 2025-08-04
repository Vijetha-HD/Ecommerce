const mongoose = require("mongoose");
require("dotenv").config();
const keys = require("./config/keys");
const seedUser = require("./seedUser"); // Import seeding function

async function connectDB() {
  try {
    // ✅ Print the URI to verify it matches your working mongosh string
    console.log("Connecting to MongoDB with URI:", keys.mongoURI);

    await mongoose.connect(keys.mongoURI, {
      useNewUrlParser: true,
      useUnifiedTopology: true
    });
    console.log("Connected to DB");

    // Seed default user
    await seedUser();
  } catch (err) {
    console.error("Error connecting to DB:", err);
    console.log("Server will start without database connection. Some features may not work.");
    console.log("To fix this:");
    console.log("1. Install MongoDB: https://www.mongodb.com/try/download/community");
    console.log("2. Start MongoDB service: Run Command Prompt as Administrator and type 'net start MongoDB'");
    console.log("3. Or use MongoDB Atlas cloud database");
    // Don't exit the process, let the server start without DB
  }
}

connectDB();
