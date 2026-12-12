
import { useState, useEffect } from "react";

function EffectLab() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("");

  // A: Runs after every render
  useEffect(() => {
    console.log("A: After every render");
  });

  // B: Runs after initial render
  useEffect(() => {
    console.log("B: Only once");
  }, []);

  // C: Runs when count changes
  useEffect(() => {
    console.log("C: Count is", count);
  }, [count]);

  return (
    <div className="effect-lab">
      <h2>Effect Warm-up</h2>

      <h3>Count: {count}</h3>

      <button onClick={() => setCount(count + 1)}>
        +1
      </button>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter your name"
      />

      <p>Name: {name}</p>
    </div>
  );
}

export default EffectLab;
