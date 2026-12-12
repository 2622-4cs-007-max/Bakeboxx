function ProductCard({ name, price, inStock }) {
  return (
    <div className="product-card">
      <h3>{name}</h3>

      <p>Price: Rs {price}</p>

      <p>{inStock ? "Available" : "Sold Out"}</p>
    </div>
  );
}

export default ProductCard;