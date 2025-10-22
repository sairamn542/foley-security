import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { FaRunning } from "react-icons/fa";
import { FaLock } from "react-icons/fa";
import { FaBriefcaseMedical } from "react-icons/fa";
import "./WhatToDo.css";

const WhatToDo = () => {
  const steps = [
    {
      icon: <FaPhoneAlt />,
      title: "Report an Incident",
      desc: "Contact the relevant authorities and provide detailed information",
    },
    {
      icon: <FaRunning />,
      title: "Evacuate the Area",
      desc: "Follow evacuation routes and proceed to a safe location",
    },
    {
      icon: <FaLock />,
      title: "Lockdown Procedures",
      desc: "Secure your location and follow instructions from authorities",
    },
    {
      icon: <FaBriefcaseMedical />,
      title: "First Aid",
      desc: "Administer first aid and seek professional medical help",
    },
  ];

  return (
    <div className="what-container">
      <h2 className="what-title">What to Do</h2>
      <p className="what-subtitle">
        Follow these guidelines to ensure your safety and the security of your
        surroundings.
      </p>

      <div className="cards">
        {steps.map((step, i) => (
          <div className="card" key={i}>
            <div className="icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
            <button className="btn">Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default WhatToDo;
