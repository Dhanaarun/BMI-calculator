
import { useState } from "react";
import "./App.css";

function App() {
  const [height, setHeight] = useState("");
  const [weight, setWeight] = useState("");
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState("");

  const calculateBMI = () => {
    if (!height || !weight || height <= 0 || weight <= 0) {
      alert("Please enter valid height and weight!");
      return;
    }

    const heightInMeters = height / 100;
    const result = weight / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(1));

    if (result < 18.5) {
      setCategory("Underweight");
    } else if (result < 25) {
      setCategory("Normal Weight");
    } else if (result < 30) {
      setCategory("Overweight");
    } else {
      setCategory("Obesity");
    }
  };

  const reset = () => {
    setHeight("");
    setWeight("");
    setBmi(null);
    setCategory("");
  };

  return (
    <div className="app">
      <div className="calculator">
        <div className="header">
          <span className="emoji">✦</span>
          <h1>Body Balance</h1>
          <p>Your personal wellness calculator</p>
        </div>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="e.g. 165"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="e.g. 55"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
        </div>

        <button className="calculate" onClick={calculateBMI}>
          Calculate BMI ✨
        </button>

        <button className="reset" onClick={reset}>
          Reset
        </button>

        {bmi && (
          <div className="result">
            <p>Your BMI Score</p>
            <h2>{bmi}</h2>
            <span>{category}</span>
          </div>
        )}

        <div className="footer">
          Made with ♡ for your wellness journey
        </div>
      </div>
    </div>
  );
}

export default App;
