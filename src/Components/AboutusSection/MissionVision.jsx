import React from "react";
import "./mission.css";
import missionImg from "../Assets/section.png"; // replace with your image path

function MissionVision() {
  return (
    <div className="mission-vision">
      <div className="mission-image">
        <img src={missionImg} alt="Our Mission & Vision" />
      </div>
      <div className="mission-content">
        <h2>Our Vision</h2>
        <p>
          At Foley Security & Training Ltd., our vision is to shape a future where safety, trust, and knowledge go hand in hand. We aspire to be more than just a service provider — we aim to be a partner in creating a world where individuals feel secure, businesses operate with confidence, and communities thrive in an environment of protection and professionalism. By embracing innovation, advanced technology, and a people-first approach, we are committed to redefining what security and training mean in today’s fast-paced world.

          We see ourselves not only as industry leaders but as pioneers who raise standards, inspire growth, and nurture talent. Our vision is to empower individuals through accredited training, giving them the skills and qualifications that unlock career opportunities and build brighter futures. At the same time, we strive to deliver security solutions that adapt to the evolving needs of society, ensuring that people and organizations are safeguarded with reliability and care.
          Ultimately, our vision is to leave a lasting legacy of trust, excellence, and empowerment.
        </p>
      </div>
    </div>
  );
}

export default MissionVision;
