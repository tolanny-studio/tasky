import { useState } from "react";
import axios from "axios";
import "./index.css";

import Form from "./components/Form";
import Tasks from "./components/Tasks";
import { type Task } from "./interface/task.interface";

const App = () => {
  // Tell TypeScript that this state will contain an array of Tasks
  const [tasks, setTasks] = useState<Task[]>([]);
  const [inputTask, setInputTask] = useState<string>("");
  const [isUpdate, setIsUpdate] = useState<boolean>(false);
  const [taskUpdateID, setTaskUpdateID] = useState<string>("");

  const handleSubmit = async () => {
    const data = { task: inputTask.trim() };

    // Prevent empty task submissions
    if (!data.task) {
      alert("Please enter a task");
      return;
    }

    if (isUpdate) {
      await axios.put(`http://localhost:3000/tasks/${taskUpdateID}`, {
        ...data,
      });

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item._id === taskUpdateID ? ({ ...item, ...data } as Task) : item,
        ),
      );

      setInputTask("")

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
    setInputTask("")
    alert(response.data.message);
  };

  return (
    <div className="bg-slate-300 min-h-screen flex justify-center p-4">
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
      />
    </div>
  );
};

export default App;
