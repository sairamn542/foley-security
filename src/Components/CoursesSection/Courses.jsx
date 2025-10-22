import React from "react";
import { FaShieldAlt, FaUserShield, FaUserTie, FaLaptopCode } from "react-icons/fa";
import "./cour.css";

const courses = [
  {
    title: "Security Guard Training",
    desc: "Learn the skills and knowledge needed to become a security guard",
    icon: <FaShieldAlt className="icon-cs" />,
  },
  {
    title: "Security Officer Training",
    desc: "Prepare for a career as a security officer with our comprehensive training",
    icon: <FaUserShield className="icon-cs" />,
  },
  {
    title: "Executive Protection",
    desc: "Specialized training for safeguarding high-profile individuals.",
    icon: <FaUserTie className="icon-cs" />,
  },
  {
    title: "First Aid & CPR for Security Personnel",
    desc: "Learn life-saving techniques to handle emergencies while on duty.",
    icon: <FaLaptopCode className="icon-cs" />,
  },
];

const Courses = () => {
  return (
    <div className="courses-container-cs">
      <h2 className="courses-title-cs">Our Courses</h2>
      <p className="courses-subtitle-cs">
        We offer a variety of security courses that are designed to meet the needs of professionals and individuals.
      </p>

      <div className="courses-grid-cs">
        {courses.map((course, i) => (
          <div key={i} className="course-card-cs">
            <div className="icon-box-cs">{course.icon}</div>
            <h3 className="card-title-cs">{course.title}</h3>
            <p className="card-desc-cs">{course.desc}</p>
            <button className="btn-cs">Learn More</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Courses;