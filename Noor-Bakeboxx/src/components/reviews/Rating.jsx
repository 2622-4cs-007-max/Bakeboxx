// function Rating() {
//   return (
//     <div className="rating">
//       <span className="material-symbols-rounded">star</span>
//       <span className="material-symbols-rounded">star</span>
//       <span className="material-symbols-rounded">star</span>
//       <span className="material-symbols-rounded">star</span>
//       <span className="material-symbols-rounded">star</span>
//     </div>
//   );
// }

// export default Rating;


function Rating({ rating }) {
  return (
    <div className="rating">
      {Array.from({ length: rating }, (_, index) => (
        <span
          className="material-symbols-rounded"
          key={index}
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          star
        </span>
      ))}
    </div>
  );
}

export default Rating;
