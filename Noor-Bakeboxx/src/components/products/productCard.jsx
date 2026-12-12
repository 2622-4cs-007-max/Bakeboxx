// import Badge from "./Badge";

// function ProductCard({ image, name, price, description }) {
//   return (
//     <div className="product-card">

//       <img src={image} alt={description} />

//       <Badge text="Best Seller" />

//       <h2>{name}</h2>

//       <p>Rs {price}</p>

//     </div>
//   );
// }

// export default ProductCard;



import { useState } from "react";
import Badge from "./Badge";

function ProductCard({ image, name, price, description, inStock, left }) {
  const [qty, setQty] = useState(1);
  const [soldOut, setSoldOut] = useState(!inStock);
  const [showDetails, setShowDetails] = useState(false);
  const [liked, setLiked] = useState(false);
  const [heartBurst, setHeartBurst] = useState(0);
const [heartAnimation, setHeartAnimation] = useState("");
  const lineTotal = price * qty;

 function handleLike() {
  if (liked) {
    setHeartAnimation("heart-down");
  } else {
    setHeartAnimation("heart-up");
  }

  setLiked(!liked);
  setHeartBurst((current) => current + 1);
}

  return (
    <div className="product-card">
      <img src={image} alt={description} />

      <Badge text="Best Seller" />

      <h2 className="product-heading">
        {name}

       <button
  type="button"
  className={`heart-button ${liked ? "liked" : ""}`}
  onClick={handleLike}
  aria-label={liked ? "Remove from favorites" : "Add to favorites"}
>
  {liked ? "♥" : "♡"}
</button>

       {heartBurst > 0 && (
  <span
    key={heartBurst}
    className={`floating-heart ${heartAnimation}`}
  >
    ♥
  </span>
)}
      </h2>

      <p>Rs {price}</p>

      {soldOut && <span className="sold-out">Sold Out</span>}

      {!soldOut && (
        <>
          <div className="quantity-counter">
            <button
              type="button"
              className="quantity-btn"
              onClick={() => setQty((current) => Math.max(1, current - 1))}
              disabled={qty === 1}
            >
              −
            </button>

            <span className="quantity-number">{qty}</span>

            <button
              type="button"
              className="quantity-btn"
              onClick={() => setQty((current) => current + 1)}
            >
              +
            </button>
          </div>

          <p className="line-total">Line total: Rs {lineTotal}</p>
        </>
      )}

      <button type="button" onClick={() => setSoldOut(!soldOut)}>
        {soldOut ? "Back in stock" : "Mark as sold out"}
      </button>

      <button type="button" onClick={() => setShowDetails(!showDetails)}>
        {showDetails ? "Hide details" : "Show details"}
      </button>

      {showDetails && <p>{description}</p>}

      {!soldOut && left < 5 && (
        <p>Only {left} left!</p>
      )}
    </div>
  );
}

export default ProductCard;
