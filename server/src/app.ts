import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

const app = express();

const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) throw new Error("Database URL is missing !!!");

const PORT = process.env.PORT;

const startServer = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log("Connected to database!!!");

    app.listen(PORT, () => console.log(`Application running on port ${PORT}`));
  } catch (error) {
    console.log("Unable to connect to database : " + error);
    process.exit(1);
  }
};

startServer();
