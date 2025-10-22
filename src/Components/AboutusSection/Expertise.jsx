import React from "react";
import "./expertise.css";

// placeholder images (will be replaced with the links below)
import service1 from "../Assets/physicalsequrity.png";
import service2 from "../Assets/technicalsecurity.png";
import service3 from "../Assets/securityconsulting.png";
import service4 from "../Assets/securitycourses.png";

const servicesData = [
  { 
    id: 1, 
    title: "Physical Security", 
    desc: "Expert on-site guards, mobile patrols, and event security to protect your premises and assets.", 
    img: service1 
  },
  { 
    id: 2, 
    title: "Technical Security", 
    desc: "Installation and management of advanced CCTV, access control, and alarm systems.", 
    img: service2 
  },
  { 
    id: 3, 
    title: "Security Consulting", 
    desc: "Comprehensive risk assessments and strategic planning to identify and mitigate vulnerabilities.", 
    img: service3 
  },
  { 
    id: 4, 
    title: "Security Courses", 
    desc: "Professional training and certification programs for aspiring security personnel and corporate teams.", 
    img: service4 
  },
];

const Expertise = () => {
  return (
    <section className="expertise-section">
      <div className="container">
        <div className="expertise-header">
          <h2 className="expertise-title">Our Expertise</h2>
          <p className="expertise-subtitle">
            Comprehensive security solutions and professional training programs tailored to your needs
          </p>
        </div>
        
        <div className="expertise-grid">
          {servicesData.map((service) => (
            <div className="expertise-card" key={service.id}>
              <div className="card-icon">
                <img src={service.img} alt={service.title} />
              </div>
              <div className="card-content">
                <h3 className="card-title">{service.title}</h3>
                <p className="card-desc">{service.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Expertise;