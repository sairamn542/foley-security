import React from "react";
import "./contactdetails.css";
import { FaMapMarkerAlt, FaEnvelope, FaClock } from "react-icons/fa";

function ContactCards() {
  return (
    <div className="cards-container">
      {/* Visit */}
      <div className="card-item">
        <div className="card-icon">
          <FaMapMarkerAlt />
        </div>
        <h3>Visit Our Place</h3>
        <p>
          Unit C20 Block C Office
          Bizspace Business Park, Kings Road
          Tysley, Birmingham B11 2AL</p>
      </div>

      {/* Contact */}
      <div className="card-item">
        <div className="card-icon">
          <FaEnvelope />
        </div>
        <h3>Contact Us</h3>
        <a href="mailto:training@foleysat.com" className="anchor">training@foleysat.com</a><br />
        <a href="mailto:info@foleysat.com" className="anchor">info@foleysat.com</a><br />
        <a href="tel:+447484691838" className="anchor">+447484691838</a>
      </div>

      {/* Office Time */}
      <div className="card-item">
        <div className="card-icon">
          <FaClock />
        </div>
        <h3>Office Time</h3>
        <p>Mon-Fri from 8am to 6pm</p>
      </div>
    </div>
  );
}

export default ContactCards;
