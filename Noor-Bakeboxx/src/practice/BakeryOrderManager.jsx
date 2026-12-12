
// import { useState, useEffect } from "react";
// import { products } from "../data/products";

// // Import product images
// import brownie from "../assets/brownie.jpg";
// import nankhatai from "../assets/nankhatai.jpg";
// import roll from "../assets/roll.jpg";
// import cookies from "../assets/cookies.jpg";
// import cupcakes from "../assets/cupcakes.jpg";

// // Match product IDs with images
// const productImages = {
//   1: brownie,
//   2: nankhatai,
//   3: roll,
//   4: cookies,
//   5: cupcakes,
// };

// function BakeryOrderManager() {

//   // Restore saved orders from localStorage
//   const [orders, setOrders] = useState(() => {
//     const savedOrders = localStorage.getItem("bakeryOrders");

//     return savedOrders ? JSON.parse(savedOrders) : [];
//   });

//   // Store selected category
//   const [category, setCategory] = useState("All");

//   // Save orders whenever they change
//   useEffect(() => {
//     localStorage.setItem("bakeryOrders", JSON.stringify(orders));
//   }, [orders]);

//   // Filter products by category
//   const filteredProducts =
//     category === "All"
//       ? products
//       : products.filter((product) =>
//           product.inStock
//             ? category === "Available"
//             : category === "Sold Out"
//         );

//   // Calculate total price
//   const total = orders.reduce(
//     (sum, item) => sum + item.price,
//     0
//   );

//   // Add product to orders
//   function addOrder(product) {
//     if (!product.inStock) return;

//     setOrders((previousOrders) => [
//       ...previousOrders,
//       product,
//     ]);
//   }

//   // Clear all orders
//   function clearOrders() {
//     setOrders([]);
//   }

//   return (
//     <div className="order-manager">

//       <h2>Bakery Order Manager</h2>

//       {/* Category filter */}
//       <select
//         value={category}
//         onChange={(e) => setCategory(e.target.value)}
//       >
//         <option value="All">All Products</option>
//         <option value="Available">Available</option>
//         <option value="Sold Out">Sold Out</option>
//       </select>

//       {/* Display products */}
//       {filteredProducts.map((product) => (
//         <div key={product.id} className="order-product">

//           <img
//             src={productImages[product.id]}
//             alt={product.name}
//             className="order-product-image"
//           />

//           <div className="order-product-info">

//             <h3>{product.name}</h3>

//             <p>Price: Rs. {product.price}</p>

//             <p>
//               {product.inStock
//                 ? `Available: ${product.left} left`
//                 : "Sold Out"}
//             </p>

//             <button
//               onClick={() => addOrder(product)}
//               disabled={!product.inStock}
//             >
//               Add to Order
//             </button>

//           </div>
//         </div>
//       ))}

//       {/* Order summary */}
//       <div className="order-summary">

//         <h3>Your Orders: {orders.length}</h3>

//         <h3>Total: Rs. {total}</h3>

//         <button
//           className="clear-orders"
//           onClick={clearOrders}
//           disabled={orders.length === 0}
//         >
//           Clear Orders
//         </button>

//       </div>

//     </div>
//   );
// }

// export default BakeryOrderManager;


// Import product images

import { useState, useEffect, useCallback } from "react";
import { products } from "../data/products";

// Import product images
import brownie from "../assets/brownie.jpg";
import nankhatai from "../assets/nankhatai.jpg";
import roll from "../assets/roll.jpg";
import cookies from "../assets/cookies.jpg";
import cupcakes from "../assets/cupcakes.jpg";

// Match product IDs with images
const productImages = {
  1: brownie,
  2: nankhatai,
  3: roll,
  4: cookies,
  5: cupcakes,
};

function BakeryOrderManager() {

  // State variables
  const [orders, setOrders] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load saved orders
  const loadOrders = useCallback(() => {
    setLoading(true);
    setError("");

    // Small delay so the loading screen is visible
    setTimeout(() => {
      try {
        const savedOrders = localStorage.getItem("bakeryOrders");
        // const savedOrders = "{invalid json}";
        const parsedOrders = savedOrders
          ? JSON.parse(savedOrders)
          : [];

        if (!Array.isArray(parsedOrders)) {
          throw new Error("Invalid saved orders");
        }

        setOrders(parsedOrders);
      } catch (err) {
        setError("Could not load orders. Please try again.");
      } finally {
        setLoading(false);
      }
    }, 2000);
  }, []);

  // Run loadOrders when component first appears
  useEffect(() => {
    loadOrders();
  }, [loadOrders]);

  // Save orders whenever they change
  useEffect(() => {
    if (!loading && !error) {
      localStorage.setItem("bakeryOrders", JSON.stringify(orders));
    }
  }, [orders, loading, error]);

  // Filter products by category
  const filteredProducts =
    category === "All"
      ? products
      : products.filter((product) =>
          category === "Available"
            ? product.inStock
            : !product.inStock
        );

  // Calculate total price
  const total = orders.reduce(
    (sum, item) => sum + item.price,
    0
  );

  // Add product to orders
  function addOrder(product) {
    if (!product.inStock) return;

    setOrders((previousOrders) => [
      ...previousOrders,
      product,
    ]);
  }

  // Clear all orders
  function clearOrders() {
    setOrders([]);
  }

  // Loading screen
  if (loading) {
    return (
      <div className="order-manager status-screen">
        <h2>Bakery Order Manager</h2>

        <div className="loading-spinner"></div>

        <p>Loading your bakery orders...</p>
      </div>
    );
  }

  // Error screen
  if (error) {
    return (
      <div className="order-manager status-screen">
        <h2>Something went wrong!</h2>

        <p className="error-message">{error}</p>

        <button onClick={loadOrders}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="order-manager">

      <h2>Bakery Order Manager</h2>

      {/* Category filter */}
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Products</option>
        <option value="Available">Available</option>
        <option value="Sold Out">Sold Out</option>
      </select>

      {/* Display products */}
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <div key={product.id} className="order-product">

            <img
              src={productImages[product.id]}
              alt={product.name}
              className="order-product-image"
            />

            <div className="order-product-info">

              <h3>{product.name}</h3>

              <p>Price: Rs. {product.price}</p>

              <p>
                {product.inStock
                  ? `Available: ${product.left} left`
                  : "Sold Out"}
              </p>

              <button
                onClick={() => addOrder(product)}
                disabled={!product.inStock}
              >
                Add to Order
              </button>

            </div>
          </div>
        ))
      ) : (
        <p>No products found.</p>
      )}

      {/* Order summary */}
      <div className="order-summary">

        <h3>Your Orders: {orders.length}</h3>

        {orders.length === 0 ? (
          <p>No orders yet. Add a product!</p>
        ) : (
          <p>You have {orders.length} items in your order.</p>
        )}

        <h3>Total: Rs. {total}</h3>

        <button
          className="clear-orders"
          onClick={clearOrders}
          disabled={orders.length === 0}
        >
          Clear Orders
        </button>

      </div>

    </div>
  );
}

export default BakeryOrderManager;
