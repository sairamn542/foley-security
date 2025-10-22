import React from "react";
import "./contactsection.css";

function ContactSection() {
  return (
    <div className="contact-section2">
      {/* Left side: Map */}
      <div className="contact-left">
        <iframe
          title="Our Location — Bizspace Tyseley, Birmingham"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2440.XXXXXX!2d-1.XXXXXXXX!3d52.XXXXX!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4870XXXXXXXXXXXX%3A0xXXXXXXXXXXXX!2sBizSpace%20Business%20Park%2C%20Kings%20Road%2C%20Tyseley%2C%20Birmingham%20B11%202AL!5e0!3m2!1sen!2suk!4v169xxxxx!5m2!1sen!2suk"
          allowfullscreen
          loading="lazy"
          className="map-iframe"
        ></iframe>
      </div>

      {/* Right side: Contact Form */}
      <div className="contact-right">
        <h2>Contact Us</h2>
        <form>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email Address" required />
          <input type="tel" placeholder="Phone Number" required />
          <select required>
            <option value="">Select a subject</option>
            <option value="corporate">Course Information</option>
            <option value="industrial">Registration Inquiry</option>
            <option value="retail">Partnership Opportunity</option>
            <option value="event">Complaint</option>
            <option value="residential">Other</option>
          </select>
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default ContactSection;
