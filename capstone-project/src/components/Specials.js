import React from "react";
import './Specials.css';

function Specials({ images }) {
  return (
    <section className="specials-section">
      <h3 className="section-title">Special Offers</h3>
      <div className="specials-container">
        {images.map((img, index) => (
          <div className="special-card" key={index}>
            <img src={img} alt={`Special ${index + 1}`} />
          </div>
        ))}
      </div>
    </section>
  );
}
export default Specials;