
import { products } from "../data/products.js";
import ProductCard from "./ProductCard";

function BakeryMenu() {
  return (
    <div className="bakery-menu">
      <h2>Our Bakery Menu</h2>

      <p>Total Products: {products.length}</p>

      <div className="product-list">
        {products.length > 0 ? (
          products.map((item) => (
            <ProductCard
              key={item.id}
              name={item.name}
              price={item.price}
              inStock={item.inStock}
            />
          ))
        ) : (
          <p>No bakery products available right now.</p>
        )}
      </div>
    </div>
  );
}

export default BakeryMenu;

