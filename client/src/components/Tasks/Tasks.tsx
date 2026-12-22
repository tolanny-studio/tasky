import axios from "axios";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { GrUpdate } from "react-icons/gr";
import { MdDeleteForever } from "react-icons/md";

import { type Task } from "../../interface/task.interface";

interface taskProps {
  tasks: Task[];
  setTasks: Dispatch<SetStateAction<Task[]>>;
  setIsUpdate: Dispatch<SetStateAction<boolean>>;
  setInputTask: Dispatch<SetStateAction<string>>;
  setTaskUpdateID: Dispatch<SetStateAction<string>>;
}

const Tasks = ({
  tasks,
  setTasks,
  setIsUpdate,
  setInputTask,
  setTaskUpdateID,
}: taskProps) => {
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const taskResponse = await axios.get<Task[]>(
          "http://localhost:3000/tasks",
        );

        setTasks(taskResponse.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchTasks();
  }, [setTasks]);

  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`http://localhost:3000/tasks/${id}`);

      setTasks((prevTask) => prevTask.filter((task) => task._id !== id));
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdate = (task: string, taskID: string) => {
    setIsUpdate(true);
    setInputTask(task);
    setTaskUpdateID(taskID);
  };

  return (
    <div className="flex flex-col gap-4 w-[80%]">
      {tasks.map((item) => (
        <div key={item._id} className="flex justify-between gap-4">
          <span className={`flex-5 ${item.completed ? "line-through" : ""}`}>
            {item.task}
          </span>

          <button onClick={() => handleUpdate(item.task, item._id)}>
            <GrUpdate />
          </button>

          <button onClick={() => handleDelete(item._id)}>
            <MdDeleteForever />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Tasks;
