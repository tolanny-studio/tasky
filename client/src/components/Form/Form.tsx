
import { type Dispatch, type SetStateAction } from "react";
import { FaPlus, FaCheck } from "react-icons/fa";

interface FormProps {
  handleSubmit: (formData: FormData) => void | Promise<void>;
  inputTask: string;
  setInputTask: Dispatch<SetStateAction<string>>;
  isUpdate: boolean;
}

const Form = ({
  handleSubmit,
  inputTask,
  setInputTask,
  isUpdate,
}: FormProps) => {
  return (
    <form
      action={handleSubmit}
      className="fixed bottom-5 left-1/2 flex w-[calc(100%-2rem)] max-w-2xl -translate-x-1/2 items-center gap-2 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
    >
      <input
        type="text"
        name="task"
        placeholder={isUpdate ? "Update your task..." : "Add a new task..."}
        value={inputTask}
        onChange={(event) => setInputTask(event.target.value)}
        className="min-w-0 flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400"
      />

      <button
        type="submit"
        className="flex shrink-0 items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 active:scale-95"
      >
        {isUpdate ? <FaCheck /> : <FaPlus />}
        <span>{isUpdate ? "Update" : "Add task"}</span>
      </button>
    </form>
  );
};

export default Form;
