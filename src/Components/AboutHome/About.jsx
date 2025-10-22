import React from "react";
import "./about.css";
import img from "../Assets/dot.png";
import aboutimg from "../Assets/about.png";
import wapp from "../Assets/whatsapp.png";
import home from "../Assets/home.png";

const data = [
    "Security Industry Authority (SIA) licensing courses",
	"First Aid and Emergency Response",
	"Conflict Management and Physical Intervention",
	"Health, Safety, and Compliance Training"

];

function About() {
    return (
        <div className="about-section">
            <div className="about-left">
                <img src={aboutimg} alt="about" className="about-img" />
            </div>
            <div className="about-right">
                <h2 className="about-title">Your Safety Is Our Priority</h2>
                <p>
                   Foley Security and Training Limited is committed to delivering accredited training programs that equip individuals with the essential knowledge, practical skills, and recognized qualifications required to obtain security badges and build a successful career in the security industry.

Whether you are looking to start your journey, enhance your existing qualifications, or simply refresh your skills, our expert-led courses are tailored to support your professional development at every stage.

We focus on combining theory with real-world practice, ensuring that our learners gain both the confidence and competence needed to excel in various security roles. With a team of experienced trainers and a learner-centered approach, we make sure every participant receives the guidance, resources, and mentorship required to achieve their goals.

At Foley Security and Training Limited, our mission is clear: to train, qualify, and empower people for a safer and more secure future.

                </p>
                {/* <div className="about-list">
                    {data.map((ele, ind) => (
                        <div className="list-item" key={ind}>
                            <img src={img} className="list-icon" alt="dot" />
                            <span>{ele}</span>
                        </div>
                    ))}
                </div> */}
                {/* <div className="navigation-icon">
                    <div>
                        <img src={wapp} alt="wapp" />
                    </div>
                    <div>
                        <img src={home} alt="home" />
                    </div>
                </div> */}
            </div>
        </div>
    );
}

export default About;
