import React from "react";
import foodImg2 from "../assets/home-banner-img.png";
import bg1 from "../assets/home-banner-bg.png";
const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Delicious Meals, Delivered to You</h1>
        <p>
          Experience fresh and tasty meals prepared with love. Order now and
          enjoy your favorite dishes anytime.
        </p>
        <button style={{ backgroundColor: "#f7931e", color: "white", border: "none", padding: "12px 24px", borderRadius: "5px", cursor: "pointer" }}>Order Now</button>
      </div>
      <div className="hero-image" style={{ backgroundImage: `url(${bg1})`, zIndex: -1 }}>
        <img src={foodImg2} alt="Delicious food" />
      </div>
    </section>
  );
};

export default Hero;
