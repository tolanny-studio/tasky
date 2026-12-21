import "./index.css";

import Form from "./components/Form";
import Tasks from "./components/Tasks";

const App = () => {
  return (
    <div className="bg-slate-300 min-h-screen flex justify-center p-10">
      <Tasks />
      <Form />
    </div>
  );
};

export default App;
