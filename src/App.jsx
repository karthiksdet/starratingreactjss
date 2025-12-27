import React, { useState } from "react";
import "./App.css";

function App() {
  // Step 1: Store selected rating
  const [rating, setRating] = useState(0);

  // Step 2: Store hover state
  const [hover, setHover] = useState(0);

  return (
    <div className="container">
      <h1>⭐ Star Rating</h1>

      <div className="stars">
        {[1, 2, 3, 4, 5].map((star) => {
          return (
            <span
              key={star}
              className={
                star <= (hover || rating) ? "star filled" : "star"
              }
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
            >
              ★
            </span>
          );
        })}
      </div>

      <p>You rated: {rating} star(s)</p>
    </div>
  );
}

export default App;
