const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/EmployeeDB");
    console.log("MongoDB connected Successfully");
  } catch (error) {
    console.log("Database connection error :", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
