const mongoose = require("mongoose");

// Connect to MongoDB
const connectDB = async () => {
  try {
    (await mongoose.connect(process.env.MONGODB_URL),
      console.log("MongoDB connected to Darlington's server"));
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    process.exit(1); // Exit the process with failure
  }
};

module.exports = connectDB;
