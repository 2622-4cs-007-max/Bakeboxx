import { useState, useEffect } from "react";

function BakeTimer() {
  const [seconds, setSeconds] = useState(10);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => s - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="bake-timer">
      <h2>Bake Timer</h2>
      <h3>{seconds} seconds remaining</h3>
    </div>
  );
}

export default BakeTimer;