import { useState } from "react";
import axios from "axios";
import "./index.css";

import Form from "./components/Form";
import Tasks from "./components/Tasks";
import { type Task } from "./interface/task.interface";

const App = () => {
  // Tell TypeScript that this state will contain an array of Tasks
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleSubmit = async (formData: FormData) => {
    const data = Object.fromEntries(formData);

    // Prevent empty task submissions
    if (!data || !String(data).trim()) {
      alert("Please enter a task");
      return;
    }

    // Tell Axios the structure of the response from your backend
    const response = await axios.post<{ message: string; newTask: Task }>(
      "http://localhost:3000/tasks",
      {
        ...data,
        completed: false,
      },
    );

    // Add the actual task, not the entire response object
    setTasks((prevTasks) => [...prevTasks, response.data.newTask]);
    alert(response.data.message)
  };



  return (
    <div className="bg-slate-300 min-h-screen flex justify-center p-4">
      <Tasks tasks={tasks} setTasks={setTasks} />
      <Form handleSubmit={handleSubmit} />
    </div>
  );
};

export default App;
