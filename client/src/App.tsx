
import { useState } from "react";
import axios from "axios";
import "./index.css";

import Form from "./components/Form";
import Tasks from "./components/Tasks";
import { type Task } from "./interface/task.interface";

const API_URL = "http://localhost:3000/tasks";

const App = () => {
  // Store all tasks retrieved from the backend
  const [tasks, setTasks] = useState<Task[]>([]);

  // Form and editing states
  const [inputTask, setInputTask] = useState<string>("");
  const [isUpdate, setIsUpdate] = useState<boolean>(false);
  const [taskUpdateID, setTaskUpdateID] = useState<string>("");

  const handleSubmit = async (formData: FormData) => {
    const task = String(formData.get("task") ?? "").trim();

    // Prevent empty task submissions
    if (!task) {
      alert("Please enter a task");
      return;
    }

    try {
      const data = { task };

      if (isUpdate) {
        // Update an existing task
        const response = await axios.patch<{ updatedTask: Task }>(
          `${API_URL}/${taskUpdateID}`,
          data,
        );

        // Replace the old task with the updated document
        setTasks((prevTasks) =>
          prevTasks.map((item) =>
            item._id === taskUpdateID ? response.data.updatedTask : item,
          ),
        );

        // Reset the form and editing states
        setInputTask("");
        setIsUpdate(false);
        setTaskUpdateID("");

        return;
      }

      // Create a new task
      const response = await axios.post<{ message: string; newTask: Task }>(
        API_URL,
        {
          ...data,
          completed: false,
        },
      );

      // Add the newly created task to the existing list
      setTasks((prevTasks) => [...prevTasks, response.data.newTask]);

      setInputTask("");

      alert(response.data.message);
    } catch (error) {
      console.error("Unable to save task:", error);
      alert("Unable to save task. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        <Tasks
          tasks={tasks}
          setTasks={setTasks}
          setIsUpdate={setIsUpdate}
          setInputTask={setInputTask}
          setTaskUpdateID={setTaskUpdateID}
        />

        <Form
          handleSubmit={handleSubmit}
          inputTask={inputTask}
          setInputTask={setInputTask}
          isUpdate={isUpdate}
        />
      </div>
    </div>
  );
};

export default App;
