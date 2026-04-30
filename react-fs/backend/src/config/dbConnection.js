import mongoose from "mongoose";
import dotenv from "dotenv/config";

export async function connectDB() {
  const url = process.env.mongoUrl;
  try {
   
    await mongoose.connect(url);
    console.log("MongoDB connected");
  } catch (error) {
    console.error("Not connected:", error);
  }
}
