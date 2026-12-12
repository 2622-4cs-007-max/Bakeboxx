import { useState, useEffect } from "react";

function TabTitle() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    document.title = `Bake Box - ${count}`;
  }, [count]);

  return (
    <div  className="tab-title">
      <h2>Count: {count}</h2>
      <button onClick={() => setCount(count + 1)}>
        +1
      </button>
    </div>
  );
}

export default TabTitle;