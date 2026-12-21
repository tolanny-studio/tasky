import "dotenv/config";
import express from "express";
import mongoose from "mongoose";

import TaskModel from "./model/task.model.js";

const app = express();

app.use(express.json());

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
    return res.status(500).json({ message: "Unable to fetch tasks:" + error });
  }
});

app.post("/tasks", async (req, res) => {
  try {
    const newTask = new TaskModel(req.body);
    if (!newTask)
      return res.status(400).json({ message: "No new task in body" });
    await newTask.save();
    return res.status(201).json({ message: "New task created", newTask });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Unable to create a friend:" + error });
  }
});

app.put("/tasks/:id", async (req, res) => {
  const { id } = req.params;
  console.log(id);

  try {
    const updatedTask = await TaskModel.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!updatedTask) return res.status(400).json({ message: "No new update" });

    res.status(200).json({ message: "New task updated", updatedTask });
  } catch (error) {
    return res.status(500).json({ message: "Unable to update task :" + error });
  }
});

app.delete("/tasks/:id", async (req, res) => {
  const { id } = req.params;

  try {
    const deletedTask = await TaskModel.findByIdAndDelete(id);
    if (!deletedTask)
      return res.status(400).json({ message: "No task with such id!!!" });
    res.status(200).json({ message: "Task deleted", deletedTask });
  } catch (error) {
    return res
      .status(500)
      .json({ message: "Unable to delete task : " + error });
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
