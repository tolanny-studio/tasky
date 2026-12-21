import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

import TaskModel from "./model/task.model.js";

const app = express();

const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) throw new Error("Database URL is missing !!!");

const PORT = process.env.PORT;

app.get("/tasks", async (req, res) => {
  try {
    const tasks = await TaskModel.find({});
    if (tasks.length === 0)
      return res.status(404).json({ message: "No tasks in database!!!" });

    return res.status(200).json(tasks);
  } catch (error) {
    return res.status(500).json({ message: "Internal server error" });
  }
});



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
