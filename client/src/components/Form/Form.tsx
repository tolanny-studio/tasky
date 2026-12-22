import { type Dispatch, type SetStateAction } from "react";
import { FaCentercode } from "react-icons/fa";

interface FormProps {
  handleSubmit: () => void | Promise<void>;
  inputTask: string;
  setInputTask: Dispatch<SetStateAction<string>>;
}

const Form = ({ handleSubmit, inputTask, setInputTask }: FormProps) => {
  return (
    <form
      action={handleSubmit}
      className="fixed bottom-0 left-1/2 -translate-x-1/2 flex border text-white"
    >
      <input
        type="text"
        name="task"
        className="px-4 py-2 rounded focus:outline-none"
        value={inputTask}
        onChange={(e) => setInputTask(e.target.value)}
      />
      <button className="text-white bg-slate-900 text-4xl p-1">
        <FaCentercode />
      </button>
    </form>
  );
};

export default Form;
