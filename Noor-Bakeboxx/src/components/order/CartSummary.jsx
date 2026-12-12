
import { cart } from "../../data/cart.js";

function CartSummary() {
  let subtotal = 0;

  for (let i = 0; i < cart.length; i++) {
    subtotal += cart[i].price * cart[i].qty;
  }

  const delivery = subtotal >= 3000 ? 0 : 100;

  return (
   <div className="ma"> <div className="cart-summary">
      <h2>Your Box</h2>

      {cart.length > 0 ? (
        cart.map((item) => (
          <div className="cart-item" key={item.id}>
            <p>{item.name} × {item.qty}</p>
            <p>Rs {item.price * item.qty}</p>
          </div>
        ))
      ) : (
        <p>Your box is empty. Add something yummy!</p>
      )}

      {cart.length > 0 && (
        <div className="cart-total">
          <p>
            Delivery: {delivery === 0 ? "Free" : `Rs ${delivery}`}
          </p>

          <h3>Total: Rs {subtotal + delivery}</h3>
        </div>
      )}
    </div> </div>
  );
}

export default CartSummary;
