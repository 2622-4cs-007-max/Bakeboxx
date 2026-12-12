
import { useState } from "react";

function WaterTracker() {
  const goal = 8;
  const [glasses, setGlasses] = useState(0);

  const percent = Math.min(100, (glasses / goal) * 100);

  return (
    <section className="water-section">
      <div className="water-tracker">

        <div className="water-icon">💧</div>

        <h2>Stay Hydrated!</h2>

        <p className="water-subtitle">
          A little water, a little self-care.
        </p>

        <h3>
          Glasses today: <span>{glasses}</span> of {goal}
        </h3>

        <p className="water-total">
          Total: {glasses * 250} ml
        </p>

        <div className="water-glasses">
          {Array.from({ length: goal }).map((_, index) => (
            <span
              key={index}
              className={index < glasses ? "glass filled" : "glass"}
            >
              🥛
            </span>
          ))}
        </div>

        {glasses < goal ? (
          <p className="water-message">
            {goal - glasses} more to go!
          </p>
        ) : (
          <p className="water-message">
            Goal reached! Well done. ✨
          </p>
        )}

        <div className="bar">
          <div
            className="fill"
            style={{ width: percent + "%" }}
          ></div>
        </div>

        <div className="water-buttons">
          <button onClick={() => setGlasses(glasses + 1)}>
            + Add a glass
          </button>

          <button onClick={() => setGlasses(Math.max(0, glasses - 1))}>
            Remove
          </button>

          <button onClick={() => setGlasses(0)}>
            Reset
          </button>
        </div>

      </div>
    </section>
  );
}

export default WaterTracker;
