import React, { useState } from 'react';
import "../../assets/calculator/Style/Style.css";

const Home = () => {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null); // null initially

  // Validate input
  const getNumber = () => {
    if (input === "") {
      alert("Please enter a number ");
      return null;
    }

    const num = Number(input);

    if (num <= 0) {
      alert("Please enter a number > 0");
      return null;
    }

    return num;
  };

  // ADD
  const handleAdd = () => {
    const n = getNumber();
    if (n !== null) {
      setResult(prev => prev === null ? n + n : prev + n); 
    }
  };

  // SUBTRACT
  const handleSubtract = () => {
    const n = getNumber();
    if (n !== null) {
      setResult(prev => prev === null ? n - n : prev - n);
    }
  };

  // MULTIPLY
  const handleMultiply = () => {
    const n = getNumber();
    if (n !== null) {
      setResult(prev => prev === null ? n * n : prev * n);
    }
  };

  // DIVIDE
  const handleDivide = () => {
    const n = getNumber();
    if (n !== null) {
      setResult(prev => prev === null ? n / n : prev / n);
    }
  };

  return (
    <div className="calc-div">
      <div className='calculator'>

        <h1 style={{ color: "white", fontSize: "30px" }}>
          Simplest Working Calculator
        </h1>

        <h2 style={{ color: "white", marginBottom: "10px" }}>
          Total: {result !== null ? result : 0}
        </h2>

        <div className="bar">
          <input
            min="0"
            placeholder="Enter number only"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
        </div>

        <div className='btns'>
          <button onClick={handleAdd}>add</button>
          <button onClick={handleSubtract}>subtract</button>
          <button onClick={handleMultiply}>multiply</button>
          <button onClick={handleDivide}>divide</button>
          <button onClick={() => setInput("")}>reset input</button>
          <button onClick={() => setResult(null)}>reset result</button>
        </div>

      </div>
    </div>
  );
}

export default Home;