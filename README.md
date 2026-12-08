# Ex06 BMI Calculator
## Date: 08-12-2026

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

## PROGRAM
```
App.css


.page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 15px;
  background: linear-gradient(135deg, #dbeafe, #e9d5ff);
  font-family: Arial, sans-serif;
}

.calculator {
  width: 100%;
  max-width: 430px;
  background: white;
  padding: 35px;
  border-radius: 18px;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.12);
  text-align: center;
}

.calculator h1 {
  color: #5b21b6;
  margin-bottom: 10px;
}

.subtitle {
  color: #666;
  margin-bottom: 25px;
}

.input-group {
  text-align: left;
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  font-weight: bold;
  color: #333;
  margin-bottom: 8px;
}

.input-group input {
  width: 100%;
  padding: 13px;
  border: 1px solid #ccc;
  border-radius: 8px;
  font-size: 16px;
  outline: none;
}

.input-group input:focus {
  border-color: #7c3aed;
}

button {
  width: 100%;
  padding: 13px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  cursor: pointer;
  margin-top: 10px;
}

.calculate-btn {
  background: #7c3aed;
  color: white;
}

.calculate-btn:hover {
  background: #5b21b6;
}

.reset-btn {
  background: #e5e7eb;
  color: #333;
}

.reset-btn:hover {
  background: #d1d5db;
}

.result {
  background: #f3e8ff;
  padding: 18px;
  border-radius: 12px;
  margin-top: 25px;
}

.result h2 {
  color: #5b21b6;
}

.result h1 {
  font-size: 40px;
  margin: 10px;
}

.category {
  font-size: 19px;
  font-weight: bold;
  color: #6d28d9;
}

.error {
  color: red;
  font-size: 14px;
}

.info {
  margin-top: 25px;
  padding: 15px;
  background: #f9fafb;
  border-radius: 10px;
  text-align: left;
}

.info h3 {
  color: #5b21b6;
  text-align: center;
}

.info p {
  color: #444;
  font-size: 14px;
  padding: 3px 0;
}

footer {
  text-align: center;
  margin-top: 25px;
  color: #333;
  font-size: 14px;
}

@media (max-width: 480px) {
  .calculator {
    padding: 25px 18px;
  }

  .calculator h1 {
    font-size: 25px;
  }
}

App.jsx


import React, { useState } from 'react';
import './App.css';

function App() {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState(null);
  const [category, setCategory] = useState('');
  const [error, setError] = useState('');

  const calculateBMI = () => {
    const h = Number(height);
    const w = Number(weight);

    if (!height || !weight || h <= 0 || w <= 0) {
      setError('Please enter valid height and weight.');
      setBmi(null);
      setCategory('');
      return;
    }

    const heightInMeters = h / 100;
    const result = w / (heightInMeters * heightInMeters);

    setBmi(result.toFixed(1));
    setError('');

    if (result < 18.5) {
      setCategory('Underweight');
    } else if (result < 25) {
      setCategory('Normal Weight');
    } else if (result < 30) {
      setCategory('Overweight');
    } else {
      setCategory('Obese');
    }
  };

  const resetCalculator = () => {
    setHeight('');
    setWeight('');
    setBmi(null);
    setCategory('');
    setError('');
  };

  return (
    <div className="page">
      <div className="calculator">
        <h1>BMI Calculator</h1>
        <p className="subtitle">
          Calculate your Body Mass Index
        </p>

        <div className="input-group">
          <label>Height (cm)</label>
          <input
            type="number"
            placeholder="Enter your height"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            min="1"
          />
        </div>

        <div className="input-group">
          <label>Weight (kg)</label>
          <input
            type="number"
            placeholder="Enter your weight"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            min="1"
          />
        </div>

        <button className="calculate-btn" onClick={calculateBMI}>
          Calculate BMI
        </button>

        <button className="reset-btn" onClick={resetCalculator}>
          Reset
        </button>

        {error && <p className="error">{error}</p>}

        {bmi !== null && (
          <div className="result">
            <h2>Your BMI Result</h2>
            <h1>{bmi}</h1>
            <p className="category">{category}</p>
          </div>
        )}

        <div className="info">
          <h3>BMI Categories</h3>
          <p>Below 18.5 : Underweight</p>
          <p>18.5 – 24.9 : Normal Weight</p>
          <p>25 – 29.9 : Overweight</p>
          <p>30 and above : Obese</p>
        </div>
      </div>

      <footer>
        <p>Developed by: Asin Renix V</p>
        <p>Register Number: 212224040036</p>
      </footer>
    </div>
  );
}

export default App;

```

## OUTPUT
![alt text](image.png)
![alt text](image-1.png)

## RESULT
The program for creating BMI Calculator using React Router is executed successfully.
