import React from "react";
import { Link } from "react-router-dom";
import Chicago from "../components/Chicago";
import Specials from "../components/Specials";
import CustomersSay from "../components/CustomersSay";
import './Homepage.css';

function HomePage() {
  const specialsImages = [
    "https://cdn.pixabay.com/photo/2020/03/25/02/31/rolls-4965915_1280.jpg",
    "https://cdn.pixabay.com/photo/2017/08/29/22/19/food-2695077_1280.jpg",
    "https://cdn.pixabay.com/photo/2020/03/28/14/39/foie-gras-pate-4977313_1280.jpg"
  ];

  return (
    <>
       {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1 className="display-title">Little Lemon</h1>
          <h2 className="title">Mediterranean Restaurant</h2>
          <p>"Where fresh, authentic flavors meet comfort and hospitality."</p>

          <Chicago />

          {/* Hero Call-to-Action Button */}
          <Link to="/booking">
            <button className="btn-hero">Book a Table</button>
          </Link>
        </div>
      </section>

      {/* Specials Section */}
      <Specials images={specialsImages} />

      {/* Customers Say Section */}
      <CustomersSay />
    </>
  );
}
export default HomePage;