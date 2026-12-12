
import { useState } from "react";

function StarRating() {

  // Five stars
  const stars = [1, 2, 3, 4, 5];

  // Rating starts at 0
  const [rating, setRating] = useState(0);

  // Bonus labels
  const labels = [
    "Poor",
    "Fair",
    "Good",
    "Very good",
    "Excellent"
  ];

  return (
    <section className="rating-section">

      <div className="rating-card">

        <h2>Rate Our Bakery</h2>

        <p className="rating-subtitle">
          How was your experience with our treats?
        </p>

        <div className="stars">

          {stars.map((n) => (
            <button
              key={n}
              className="star-btn"
              onClick={() => setRating(n)}
            >
              {n <= rating ? "★" : "☆"}
            </button>
          ))}

        </div>

        {rating === 0 ? (
          <p className="rating-message">
            Tap a star to rate
          </p>
        ) : (
          <p className="rating-message">
            You rated {rating} of 5 -
            {" "}{labels[rating - 1]}
          </p>
        )}

        {rating > 0 && (
          <button
            className="clear-rating"
            onClick={() => setRating(0)}
          >
            Clear
          </button>
        )}

      </div>

    </section>
  );
}

export default StarRating;
