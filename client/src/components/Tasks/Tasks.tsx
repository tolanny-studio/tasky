
import axios from "axios";
import { useEffect, type Dispatch, type SetStateAction } from "react";
import { GrUpdate } from "react-icons/gr";
import { MdDeleteForever } from "react-icons/md";

import { type Task } from "../../interface/task.interface";

const API_URL = "http://localhost:3000/tasks";

interface TaskProps {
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
}: TaskProps) => {
  // Fetch existing tasks when the component mounts
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const taskResponse = await axios.get<Task[]>(API_URL);
        setTasks(taskResponse.data);
      } catch (error) {
        console.error("Unable to fetch tasks:", error);
      }
    };

    fetchTasks();
  }, [setTasks]);

  // Delete a task from the database and frontend
  const handleDelete = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id),
      );
    } catch (error) {
      console.error("Unable to delete task:", error);
    }
  };

  // Populate the form with the task selected for editing
  const handleUpdate = (task: string, taskID: string) => {
    setIsUpdate(true);
    setInputTask(task);
    setTaskUpdateID(taskID);
  };

  // Update the completion status in MongoDB and React state
  const handleToggle = async (id: string, completed: boolean) => {
    try {
      const response = await axios.patch<{ updatedTask: Task }>(
        `${API_URL}/${id}`,
        { completed },
      );

      // Use the updated task returned by the backend
      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item._id === id ? response.data.updatedTask : item,
        ),
      );
    } catch (error) {
      console.error("Unable to update task status:", error);
    }
  };

  return (
    <div className="mx-auto flex w-full flex-col gap-6 pb-32">
      {/* Page heading */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-indigo-600">
            Stay organised
          </p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">
            Tasky<span className="text-indigo-600">.</span>
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Keep track of what needs to get done.
          </p>
        </div>

        <div className="rounded-xl bg-white px-4 py-3 text-center shadow-sm">
          <p className="text-2xl font-bold text-indigo-600">{tasks.length}</p>
          <p className="text-xs text-slate-500">Total tasks</p>
        </div>
      </div>

      {/* Task list */}
      <div className="flex flex-col gap-3">
        {tasks.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <p className="text-lg font-semibold text-slate-700">
              No tasks yet
            </p>
            <p className="mt-1 text-sm text-slate-500">
              Add your first task using the form below.
            </p>
          </div>
        ) : (
          tasks.map((item) => (
            <div
              key={item._id}
              className="group flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:border-indigo-200 hover:shadow-md"
            >
              {/* Controlled checkbox */}
              <input
                type="checkbox"
                checked={item.completed}
                onChange={(event) =>
                  handleToggle(item._id, event.target.checked)
                }
                aria-label={`Mark ${item.task} as ${
                  item.completed ? "incomplete" : "complete"
                }`}
                className="h-5 w-5 shrink-0 cursor-pointer accent-indigo-600"
              />

              {/* Task description */}
              <span
                className={`min-w-0 flex-1 break-words text-sm font-medium transition ${
                  item.completed
                    ? "text-slate-400 line-through"
                    : "text-slate-700"
                }`}
              >
                {item.task}
              </span>

              {/* Update button */}
              <button
                type="button"
                onClick={() => handleUpdate(item.task, item._id)}
                title="Edit task"
                aria-label="Edit task"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600"
              >
                <GrUpdate size={17} />
              </button>

              {/* Delete button */}
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
                title="Delete task"
                aria-label="Delete task"
                className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
              >
                <MdDeleteForever size={21} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Tasks;
