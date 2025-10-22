import React from "react";
import "./section.css";
import foley from "../Assets/foley.png"; // ✅ correct import path

function Section() {
  return (
    <section className="main-section">
      <img src={foley} alt="Foley background" className="section-image" />
      <div className="section-content">
        {/* <h1>
          You’re <span className="curved">Safety</span>
        </h1>
        <h2>Our Priority</h2>
        <p>
          Foley Security and Training Limited delivers accredited training that
          equips individuals with the knowledge, skills, and qualifications
          required to obtain security badges and succeed in the industry.
          Whether you want to enhance your qualification or refresh your skills,
          our expert-led courses are designed to support your professional
          growth. Our mission is to train, qualify, and empower people for a
          safer future.
        </p> */}
      </div>
    </section>
  );
}

export default Section;
