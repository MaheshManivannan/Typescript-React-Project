import { useState } from "react";
import CheckBox from "./Components/CheckBox/CheckBox";
import MultipleChoice from "./Components/MultipleChoice/MultipleChoice";
import RadioButton from "./Components/RadioButton/RadioButton";
import "./App.css";

const App: React.FC = () => {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const toggleDarkMode = (): void => {
    setDarkMode((prev) => !prev);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      <button className="dark-toggle" onClick={toggleDarkMode}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>

      <div className="questions">
        <MultipleChoice />
        <RadioButton />
        <CheckBox />
      </div>
    </div>
  );
};

export default App;
