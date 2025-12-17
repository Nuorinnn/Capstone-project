import React from "react";
import './CustomersSay.css';

function CustomersSay() { const reviews = [
  {
    name: "Emma Thompson",
    comment: "The flavors are incredible! Every dish tastes fresh and full of love.",
  },
  {
    name: "Olivia Patel",
    comment: "From appetizers to desserts, every bite is a delight. Highly recommend the hummus platter!",
  },
  {
    name: "Noah",
    comment: "Perfect spot for family dinners. The menu is creative and everything is perfectly seasoned.",
  },
  {
    name: "Ava Martinez",
    comment: "Beautifully presented dishes and a warm, inviting space. I’ll definitely come back!",
  },
];
  return (
    <section className="customers-say-section">
      <h3 className="section-title">What Our Customers Say</h3>
      <div className="reviews-container">
        {reviews.map((review, index) => (
          <div className="review-card" key={index}>
            <p className="review-comment">"{review.comment}"</p>
            <p className="reviewer-name">- {review.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default CustomersSay;

