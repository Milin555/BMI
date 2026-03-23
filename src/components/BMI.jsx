import React, { useState } from 'react';
import './BMI.css';

const BMI = () => {
    const [weight, setWeight] = useState('');
    const [height, setHeight] = useState('');
    const [bmi, setBmi] = useState(null);
    const [message, setMessage] = useState('');

    const calculateBmi = (e) => {
        e.preventDefault();

        if (weight === '' || height === '') {
            alert('Please enter valid weight and height');
            return;
        }

        const h = parseFloat(height);
        const w = parseFloat(weight);

        if (h > 0 && w > 0) {
            
            const bmiValue = (w / (h * h)) * 703;
            setBmi(bmiValue.toFixed(1));

            if (bmiValue < 18.5) {
                setMessage('You are underweight');
            } else if (bmiValue >= 18.5 && bmiValue < 25) {
                setMessage('You are healthy');
            } else if (bmiValue >= 25 && bmiValue < 30) {
                setMessage('You are overweight');
            } else {
                setMessage('You are obese');
            }
        }
    };

    const reload = () => {
        window.location.reload();
    };

    return (
        <div className="bmi-container">
            <div className="bmi-card">
                <h2 className="bmi-title">BMI Calculator</h2>
                <form onSubmit={calculateBmi}>
                    <div className="input-group">
                        <label>Weight (lbs)</label>
                        <input
                            type="number"
                            placeholder="Enter Weight"
                            value={weight}
                            onChange={(e) => setWeight(e.target.value)}
                        />
                    </div>
                    <div className="input-group">
                        <label>Height (in)</label>
                        <input
                            type="number"
                            placeholder="Enter Height"
                            value={height}
                            onChange={(e) => setHeight(e.target.value)}
                        />
                    </div>
                    <div className="button-group">
                        <button type="submit" className="btn-submit">Submit</button>
                        <button type="button" className="btn-reload" onClick={reload}>Reload</button>
                    </div>
                </form>

                {bmi && (
                    <div className="result-container">
                        <h3 className="bmi-result">Your BMI is: {bmi}</h3>
                        <p className="bmi-message">{message}</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BMI;
