import React from "react";
import foodImg2 from "../assets/about-bg-img.png";
import bg2 from "../assets/about-bg.png";
const About = () => {
  return (
    <section className="about">
      <div className="about-image" style={{ backgroundImage: `url(${bg2})` }}>
        <img src={foodImg2} alt="About Food" />
      </div>
      <div className="about-content">
        <h1>Food Is An Important Part Of A Balanced Diet</h1>
        <p>
          At Foodie, we believe in bringing people together with food. Our chefs
          craft delicious meals using the freshest ingredients, delivered
          straight to your door.
          At Foodie, we believe in bringing people together with food. Our chefs
          craft delicious meals using the freshest ingredients, delivered
          straight to your door.
        </p>
      </div>
      
    </section>
  );
};

export default About;
