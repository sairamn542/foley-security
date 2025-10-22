import React from "react";
import "./heroservice.css";

function Hero() {
  return (
    <div className="hero-section">
      <img
        src={require("../Assets/security-bg.png")}
        className="hero-img"
        alt="Security Team"
      />
      <div className="overlay"></div>
      <div className="hero-content">
        <h1>
          Comprehensive Security &<br />for a Safer Tomorrow
        </h1>
        <p>From certified guards we are your partner in safety.</p>
        {/* <button className="hero-btn">View All Services</button> */}
      </div>
    </div>
  );
}

export default Hero;
