
import { useState } from "react";

function CartBadge() {
  const [count, setCount] = useState(0);
  const [warning, setWarning] = useState("Big order!");

  function addItem() {
    setCount(count + 1);
  }

  function clear() {
    setCount(0);
  }

  return (
    <section className="vb">
    <div className="cart-badge">
      <h2>Cart: {count}</h2>

      <button onClick={addItem}>Add item</button>

      <button onClick={clear}>Clear</button>

      {count > 0 && <p>Your box has items</p>}

   {count > 5 && <p className="cart-warning">{warning}</p>}
    </div>
    </section>
  );
}

export default CartBadge;
