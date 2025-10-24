import React from "react";
import "./section.css";
import foley from "../Assets/foley-section.jpg";

function Section() {
  return (
    <section className="main-section">
      <img src={foley} alt="Foley background" className="section-image" />
      <div className="section-content">
        {/* Add text or buttons here */}
      </div>
    </section>
  );
}

export default Section;
