
import { useState, useEffect } from "react";
import { products as bakeryProducts } from "../data/products";

// Import product images
import brownie from "../assets/brownie.jpg";
import nankhatai from "../assets/nankhatai.jpg";
import roll from "../assets/roll.jpg";
import cookies from "../assets/cookies.jpg";
import cupcakes from "../assets/cupcakes.jpg";

// Match each product ID with its image
const productImages = {
  1: brownie,
  2: nankhatai,
  3: roll,
  4: cookies,
  5: cupcakes,
};

function BakeBoxV6() {

  // Restore the previous search from localStorage
  const [search, setSearch] = useState(
    () => localStorage.getItem("bakerySearch") || ""
  );

  // Save search whenever it changes
  useEffect(() => {
    localStorage.setItem("bakerySearch", search);
  }, [search]);

  // Filter products by name
  const filteredProducts = bakeryProducts.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="bake-box">
      <h2>Noor's Bake Box Products</h2>

      {/* Search input */}
      <input
        type="text"
        placeholder="Search bakery products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Display filtered products */}
      {filteredProducts.length > 0 ? (
        filteredProducts.map((product) => (
          <div className="bake-product" key={product.id}>

            <img
              src={productImages[product.id]}
              alt={product.name}
              className="bake-product-image"
            />

            <div className="bake-product-info">
              <h3>{product.name}</h3>

              <p>Price: Rs. {product.price}</p>

              <p>
                {product.inStock
                  ? `Available: ${product.left} left`
                  : "Sold Out"}
              </p>

              <p>{product.description}</p>
            </div>

          </div>
        ))
      ) : (
        <p>No products found!</p>
      )}
    </div>
  );
}

export default BakeBoxV6;

