import React from "react";
import { FaShieldAlt, FaGraduationCap, FaBolt, FaChartBar } from "react-icons/fa";
import "./securityservices.css";

const SecurityServices = () => {
  return (
    <div className="security-services">
      <h2 className="heading">
        Our Professional Security Services & Training
      </h2>

      {/* Top Cards */}
      <div className="card-grid">
        <div className="card">
          <div className="icon"><FaShieldAlt /></div>
          <h3>On-Site Protection</h3>
          <p>Uniformed guards, patrol units and special operations.</p>
          <button className="btn">Request a Quote</button>
        </div>

        <div className="card">
          <div className="icon"><FaGraduationCap /></div>
          <h3>Mandated Certifications</h3>
          <p>Full compliance for state-mandated security certifications.</p>
          <button className="btn blue">View Course Schedule</button>
        </div>

        <div className="card">
          <div className="icon"><FaBolt /></div>
          <h3>Advanced Skill Development</h3>
          <p>Defensive tactics, CPR/First Aid.</p>
          <button className="btn">Learn More</button>
        </div>

        <div className="card">
          <div className="icon"><FaChartBar /></div>
          <h3>Risk Management</h3>
          <p>Threat vulnerability analysis, loss prevention.</p>
          <button className="btn">Learn More</button>
        </div>
      </div>

      {/* Detailed Services */}
      <h2 className="heading">Detailed Service Listing</h2>
      <div className="services-grid">
        <div className="service-box">
          <div className="box-header">
            <h3>Security Guard Services</h3>
            {/* <label className="switch">
              <input type="checkbox" className="form-switch" />
              <span className="slider"></span>
            </label> */}
          </div>
          <ul>
            <li>Corporate Patrol</li>
            <li>Event Security</li>
            <li>Executive Protection</li>
          </ul>
          <button className="btn">Get Pricing</button>
        </div>

        <div className="service-box">
          <div className="box-header">
            <h3>Certification Training</h3>
            {/* <label className="switch">
              <input type="checkbox" />
              <span className="slider"></span>
            </label> */}
          </div>
          <ul>
            <li>8-Hour Pre-Assignment</li>
            <li>16-Hour OJT</li>
            <li>8-Hour Annual</li>
            <li>Baton / CPR</li>
          </ul>
          <button className="btn blue">Get Now</button>
        </div>
      </div>
    </div>
  );
};

export default SecurityServices;

