
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongod://127.0.0.1:27017/code_review");
    console.log("MongoDB connected successfully!");
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
