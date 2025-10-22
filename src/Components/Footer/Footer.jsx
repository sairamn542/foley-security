import React from "react";
import "./footer.css";
import logo from "../Assets/logo.png";
import { FaMapMarkerAlt, FaRegCalendar } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
const Footer = () => {
    let navigate = useNavigate();
    const handleNavigation = (path) => {
        navigate(path);
        window.scrollTo({ top: 0, behavior: "smooth" });
    }

    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-section">
                    <div className="logo">
                        <img src={logo} alt="Logo" />
                    </div>
                    {/* <p>
            Subscribe to our newsletter today to receive latest news,
            administrate cost effective for tactical data.
          </p> */}
                    <div className="footer-contact">
                        <p>
                            <FaMapMarkerAlt /> Unit C20 Block C Office
                            Bizspace Business Park, Kings Road
                            Tysley, Birmingham B11 2AL
                        </p>
                    </div>
                </div>

                <div className="footer-section">
                    <h3>Quick Links</h3>
                    <ul>
                        <li onClick={() => handleNavigation("/aboutus")}>About Us</li>
                        <li onClick={() => handleNavigation("/courses")}>Our Courses</li>
                        <li onClick={() => handleNavigation("/services")}>Services</li>
                        <li onClick={() => handleNavigation("/contact")}>Contact Us</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Training Courses</h3>
                    <ul>
                        <li>SIA Security Training</li>
                        <li>First Aid & Emergency Response</li>
                        <li>Conflict Management</li>
                        <li>CCTV & Surveillance Training</li>
                        <li>Health & Safety Compliance</li>
                    </ul>
                </div>


                <div className="footer-section recent-posts">
                    <h3>Recent Blog Posts</h3>

                    <div className="post">
                        {/* <img src={blogImg} alt="Blog" /> */}
                        <div>
                            <p className="title">Top Skills for Security Professionals</p>
                            {/* <p className="date">
                                <FaRegCalendar className="icon-foot" /> July 10, 2025
                            </p> */}
                        </div>
                    </div>

                    <div className="post">
                        {/* <img src={newborn} alt="Blog" /> */}
                        <div>
                            <p className="title">Why SIA Licensing Matters in the UK</p>
                            {/* <p className="date">
                                <FaRegCalendar className="icon-foot" /> June 28, 2025
                            </p> */}
                        </div>
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                <div>Copyright © 2025 Foley Security & Training Ltd. All Rights Reserved.</div>
                {/* <div className="footer-images">
                    <a href="https://krisantec.com" target="_blank">
                        Powered by Foley Security & Training Ltd.
                    </a>
                </div> */}
            </div>
        </footer>
    );
};

export default Footer;
