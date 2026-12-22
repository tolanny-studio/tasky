import "dotenv/config";
import express from "express";
import mongoose from "mongoose";
// @ts-ignore --cors
import cors from "cors";

import TaskModel from "./model/task.model.js";

const app = express();

app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
  process.env.CLIENT_URL,
].filter((origin): origin is string => Boolean(origin));

app.use(cors({ origin: allowedOrigins }));

// Database configuration
const mongoURI = process.env.MONGODB_URI;

if (!mongoURI) throw new Error("Database URL is missing!");

// Use 5000 if PORT is not defined in the environment variables
const PORT = Number(process.env.PORT) || 3000;

// home page
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Tasky API!",
    status: "Running",
  });
});

// GET all tasks
app.get("/tasks", async (req, res) => {
  try {
    const tasks = await TaskModel.find({});

    // An empty array is still a successful response
    return res.status(200).json(tasks);
  } catch (error) {
    console.error("Unable to fetch tasks:", error);
    return res.status(500).json({ message: "Unable to fetch tasks" });
  }
});

// CREATE a new task
app.post("/tasks", async (req, res) => {
  try {
    // Check whether the request body contains data
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Task data is required" });
    }

    const newTask = new TaskModel(req.body);

    await newTask.save();

    return res.status(201).json({
      message: "New task created",
      newTask,
    });
  } catch (error) {
    console.error("Unable to create task:", error);

    // Mongoose validation errors are caused by invalid client data
    if (error instanceof mongoose.Error.ValidationError) {
      return res.status(400).json({
        message: "Invalid task data",
        error: error.message,
      });
    }

    return res.status(500).json({ message: "Unable to create task" });
  }
});

// UPDATE an existing task (including its completion status)
app.patch("/tasks/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // Validate the supplied MongoDB ID
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    // Prevent empty update requests
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ message: "Update data is required" });
    }

    // Update only the fields supplied in req.body
    const updatedTask = await TaskModel.findByIdAndUpdate(id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });

    if (!updatedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task updated successfully",
      updatedTask,
    });
  } catch (error) {
    console.error("Unable to update task:", error);

    if (
      error instanceof mongoose.Error.ValidationError ||
      error instanceof mongoose.Error.CastError
    ) {
      return res.status(400).json({
        message: "Invalid task data",
        error: error.message,
      });
    }

    return res.status(500).json({ message: "Unable to update task" });
  }
});

// DELETE an existing task
app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;

  try {
    // Validate the ID before querying the database
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "Invalid task ID" });
    }

    const deletedTask = await TaskModel.findByIdAndDelete(id);

    if (!deletedTask) {
      return res.status(404).json({ message: "Task not found" });
    }

    return res.status(200).json({
      message: "Task deleted successfully",
      deletedTask,
    });
  } catch (error) {
    console.error("Unable to delete task:", error);
    return res.status(500).json({ message: "Unable to delete task" });
  }
});

// Connect to MongoDB before starting the Express server
const startServer = async () => {
  try {
    await mongoose.connect(mongoURI);

    console.log("Connected to database!");

    app.listen(PORT, "0.0.0.0", () => {
  console.log(`Application running on port ${PORT}`);
});
  } catch (error) {
    console.error("Unable to connect to database:", error);
    process.exit(1);
  }
};

startServer();
