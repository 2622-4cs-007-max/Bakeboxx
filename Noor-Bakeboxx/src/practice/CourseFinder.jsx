
import { useState } from "react";

const courses = [
  { id: 1, name: "JavaScript Starter", category: "Programming", price: 1500 },
  { id: 2, name: "Python for Beginners", category: "Programming", price: 2000 },
  { id: 3, name: "UI Design Basics", category: "Design", price: 1200 },
  { id: 4, name: "CSS Layouts", category: "Design", price: 1000 },
  { id: 5, name: "HTML Basics", category: "Programming", price: 800 },
];

function CourseFinder() {
  const [category, setCategory] = useState("All");

  // Filter courses according to selected category
  const filteredCourses =
    category === "All"
      ? courses
      : courses.filter((course) => course.category === category);

  // Calculate total price
  const totalPrice = filteredCourses.reduce(
    (total, course) => total + course.price,
    0
  );

  return (
    <div className="course-finder">
      <h2>Course Finder</h2>

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All Courses</option>
        <option value="Programming">Programming</option>
        <option value="Design">Design</option>
      </select>

      {filteredCourses.map((course) => (
        <div className="course-card" key={course.id}>
          <h3>{course.name}</h3>
          <p>Category: {course.category}</p>
          <p>Price: Rs. {course.price}</p>
        </div>
      ))}

      <h3 className="course-total">
        Total Price: Rs. {totalPrice}
      </h3>
    </div>
  );
}

export default CourseFinder;
