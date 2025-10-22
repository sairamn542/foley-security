import React from "react";
import "./mission2.css";
import missionImg from "../Assets/mission2.png"; // replace with your image path

function Mission() {
    return (
        <div className="mission-vision2">
            <div className="mission-content2">
                <h2>Our Mission</h2>
                <p>


                   With over 15 years of experience in the plumbing industry, John Doe founded Community Plumbing Services with a clear mission: to provide reliable, high-quality plumbing solutions built on a foundation of trust and customer-first values. From the very beginning, the focus has been on more than just fixing problems — it has been about building lasting relationships, offering peace of mind, and delivering services that make a real difference in people’s lives.

Starting as a dedicated hands-on plumber, John quickly recognized the need within the community for services that were not only technically sound but also honest, affordable, and accessible to everyone. That recognition shaped the guiding principles of Community Plumbing Services, where integrity and professionalism are at the core of every project.

Today, the company continues to grow while remaining firmly rooted in the mission to serve with excellence. Every pipe repaired, every installation completed, and every customer interaction reflects a commitment to quality workmanship, transparency, and respect. Community Plumbing Services strives to be more than just a service provider — it is a trusted partner dedicated to improving homes, supporting businesses, and ensuring that every customer receives the highest level of care and attention.
                </p>
            </div>
            <div className="mission-image2">
                <img src={missionImg} alt="Our Mission & Vision" />
            </div>
            
        </div>
    );
}

export default Mission;
