import React from "react";
import Greeting from "./components/Greetings";
import Counter from "./components/Counter";

const App: React.FC = () => {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>TypeScript React Checkpoint</h1>
      <hr />

      {/* Handing a valid string to the typed name prop */}
      <Greeting name="Wisdom" />

      <hr />
      <Counter />
    </div>
  );
};

export default App;
