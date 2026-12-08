# Ex06 BMI Calculator
## Date:
8.12.2026


## AIM
To create a BMI calculator using React Router 

## ALGORITHM
### STEP 1 State Initialization
Manage the current page (Home or Calculator) using React Router.

### STEP 2 User Input
Accept weight and height inputs from the user.

### STEP 3 BMI Calculation
Calculate the BMI based on user input.

### STEP 4 Categorization
Classify the BMI result into categories (Underweight, Normal weight, Overweight, Obesity).

### STEP 5 Navigation
Navigate between pages using React Router.

## PROGRAM:
APP.jsx

```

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


```

## APP.CSS

```

.app {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 25px;
}

.calculator {
  width: 100%;
  max-width: 410px;
  background: rgba(255, 255, 255, 0.8);
  padding: 35px;
  border-radius: 28px;
  box-shadow: 0 20px 60px rgba(75, 70, 100, 0.12);
  border: 1px solid white;
}

.header {
  text-align: center;
  margin-bottom: 30px;
}

.emoji {
  font-size: 35px;
  color: #a18cd1;
}

.header h1 {
  font-size: 29px;
  color: #48405e;
  margin: 10px 0;
}

.header p {
  color: #9690a5;
  font-size: 13px;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  color: #625b77;
  font-size: 14px;
  margin-bottom: 9px;
  font-weight: 600;
}

.input-group input {
  width: 100%;
  padding: 15px;
  border: 1px solid #e5e0ef;
  border-radius: 13px;
  background: #faf9fd;
  outline: none;
  font-size: 16px;
  color: #514966;
}

.input-group input:focus {
  border-color: #a18cd1;
  box-shadow: 0 0 0 3px rgba(161, 140, 209, 0.12);
}

.calculate {
  width: 100%;
  padding: 15px;
  border: none;
  border-radius: 13px;
  background: linear-gradient(135deg, #a18cd1, #c2a6df);
  color: white;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: 0.3s;
}

.calculate:hover {
  transform: translateY(-3px);
  box-shadow: 0 8px 20px rgba(161, 140, 209, 0.3);
}

.reset {
  width: 100%;
  margin-top: 12px;
  padding: 12px;
  border: 1px solid #e5e0ef;
  border-radius: 13px;
  background: white;
  color: #807695;
  cursor: pointer;
}

.result {
  text-align: center;
  margin-top: 25px;
  padding: 22px;
  border-radius: 18px;
  background: #f3effa;
  color: #65577e;
}

.result p {
  font-size: 14px;
}

.result h2 {
  font-size: 42px;
  margin: 8px;
  color: #9076bc;
}

.result span {
  font-weight: bold;
  font-size: 15px;
}

.footer {
  text-align: center;
  color: #aaa2b7;
  font-size: 11px;
  margin-top: 25px;
}

@media (max-width: 480px) {
  .calculator {
    padding: 25px;
  }
}

```
## index.css
```

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: "Segoe UI", sans-serif;
  background: linear-gradient(135deg, #e8e0f5, #fce8ed, #e5eaf8);
  color: #48405e;
}

button,
input {
  font-family: inherit;
}

```
## main.jsx
```

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

```


## OUTPUT
![alt text](BMI.png)

## RESULT
The program for creating BMI Calculator using React Router is executed successfully.
