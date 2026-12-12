// import ReviewSara from "./ReviewSara";
// import ReviewHira from "./ReviewHira";
// import ScrollReveal from "../ScrollReveal";

// function ReviewSection() {
//   return (
//     <section className="review-section" >
// <ScrollReveal><h1 className="section-title" id="reviews">What Our Customers Say</h1>
//       <p>Sweet words from our happy customers!</p></ScrollReveal>

//       <div className="review-container">
//         <ScrollReveal>
//           <ReviewSara />
//         </ScrollReveal>

//         <ScrollReveal>
//           <ReviewHira />
//         </ScrollReveal>
//       </div>
//     </section>
//   );
// }


// export default ReviewSection;



import ReviewCard from "./ReviewCard";
import ScrollReveal from "../ScrollReveal";
import { reviews } from "../../data/reviews.js";




function ReviewSection() {
  let totalRating = 0;

for (let i = 0; i < reviews.length; i++) {
  totalRating += reviews[i].rating;
}
const averageRating =
  reviews.length > 0 ? totalRating / reviews.length : 0;
  return (
    <section className="review-section">
      <ScrollReveal>
        <h1 className="section-title" id="reviews">
          What Our Customers Say
        </h1>
        <p>Sweet words from our happy customers!</p>
      </ScrollReveal>
<p className="average-rating">
  Average Rating: {averageRating.toFixed(1)} / 5
<span className=" average-star">★</span>
</p>
{/* <p>Average Rating: {averageRating.toFixed(1)} / 5</p> */}
      {/* <div className="review-container">
        {reviews.map((review) => (
          <ScrollReveal key={review.id}>
            <ReviewCard
              name={review.name}
              rating={review.rating}
              comment={review.comment}
            />
          </ScrollReveal>
        ))}
      </div> */}
      {reviews.length > 0 ? (
  <div className="review-container">
    {reviews.map((review) => (
      <ScrollReveal key={review.id}>
        <ReviewCard
          name={review.name}
          rating={review.rating}
          comment={review.comment}
        />
      </ScrollReveal>
    ))}
  </div>
) : (
  <p>No reviews yet. Be the first!</p>
)}
    </section>
  );
}


export default ReviewSection;