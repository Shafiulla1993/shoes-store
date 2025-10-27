import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";
import User from "../models/userModel.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ✅ Load .env from backend folder
dotenv.config({ path: path.join(__dirname, "../.env") });

// Debug log
console.log("Loaded MONGO_URI from .env:", process.env.MONGO_URI);

const createAdmin = async () => {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI not found in environment variables!");
    }

    console.log("Connecting to MongoDB...");
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected");

    const email = "mueezulla.1993@gmail.com";
    const existingAdmin = await User.findOne({ email });
    if (existingAdmin) {
      console.log("✅ Admin already exists");
      process.exit(0);
    }

    const hashedPassword = await bcrypt.hash("Test@1234", 10);

    const admin = await User.create({
      name: "Mueez",
      email,
      password: hashedPassword,
      mobile: "+919738722032",
      gender: "other",
      isAdmin: true,
    });

    console.log("✅ Admin created successfully:", admin);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error creating admin:", err.message);
    process.exit(1);
  }
};

createAdmin();
