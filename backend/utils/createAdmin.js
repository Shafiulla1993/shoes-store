import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "../models/userModel.js";

dotenv.config(); // <-- must come before using process.env

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const existingAdmin = await User.findOne({ email: "mueezulla.1993@gmail.com" });
    if (existingAdmin) {
      console.log("Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("Test@1234", 10);

    const admin = await User.create({
      name: "Mueez",
      email: "mueezulla.1993@gmail.com",
      password: hashedPassword,
      mobile: "+919738722032",
      gender: "other",
      isAdmin: true,
    });

    console.log("Admin created:", admin);
    process.exit(0);
  } catch (err) {
    console.error("Error creating admin:", err.message);
    process.exit(1);
  }
};

createAdmin();
