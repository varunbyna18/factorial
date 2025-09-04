import React, { useState } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState("");
  const [result, setResult] = useState("");

  const calculateFactorial = () => {
    const num = Number(number);

    if (num < 0) {
      setResult("❌ Factorial is not defined for negative numbers.");
      return;
    }

    let fact = 1;
    for (let i = 1; i <= num; i++) {
      fact *= i;
    }

    setResult(`✅ Factorial of ${num} is ${fact}`);
  };

  return (
    <div className="container">
      <h1>Factorial Calculator</h1>

      <div className="input-section">
        <input
          type="number"
          value={number}
          placeholder="Enter a number"
          onChange={(e) => setNumber(e.target.value)}
        />
        <button onClick={calculateFactorial}>Calculate</button>
      </div>

      <div className="result">{result}</div>
    </div>
  );
}

export default App;
