import axios from "axios";
import { useEffect, useState } from "react";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const taskResponse = axios.get("http://localhost:3000/tasks");
        if (!taskResponse) return;
        setTasks((await taskResponse).data);
      } catch (error) {
        console.log(error);
      }
    };
    fetchTasks();
  }, []);
  return (
    <div>
      {tasks.map((item) => (
        <div>{item.task}</div>
      ))}
    </div>
  );
};

export default Tasks;
