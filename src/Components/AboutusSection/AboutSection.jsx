import React from 'react'
import "./about.css"
import aboutImg from "../Assets/aboutsection2.png"

function AboutSection() {
    return (
        <div className="cover">
            <img src={aboutImg} alt="About Us" className="cover-img" />
            <div className="cover-overlay"></div>
            {/* <h1 className="cover-text">About Us</h1> */}
        </div>
    )
}

export default AboutSection
