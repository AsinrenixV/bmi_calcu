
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
