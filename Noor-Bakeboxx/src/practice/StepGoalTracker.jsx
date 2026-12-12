
import { useState } from "react";


function StepGoalTracker() {

  const [steps, setSteps] = useState(0);
  const [goal, setGoal] = useState(5000);

  // Computed values
  const percentage = Math.min((steps / goal) * 100, 100);
  const remainingSteps = Math.max(goal - steps, 0);

  // Event handlers
  const handleSteps = (value) => {
    setSteps(steps + value);
  };

  const resetSteps = () => {
    setSteps(0);
  };

  return (
    <div className="step-tracker">

      <h1>My Step Tracker</h1>
      <p>Track your daily walking progress!</p>

      <h2>{steps} / {goal} Steps</h2>

      <h2>{percentage.toFixed(0)}%</h2>

      <p>{remainingSteps} steps remaining</p>

      {steps === 0 && <p>No steps added yet!</p>}

      {steps >= goal && <h3>Goal Reached!</h3>}

      <button onClick={() => handleSteps(500)}>
        +500 Steps
      </button>

      <button onClick={() => handleSteps(1000)}>
        +1000 Steps
      </button>

      <button onClick={resetSteps}>
        Reset
      </button>

    </div>
  );
}

export default StepGoalTracker;
