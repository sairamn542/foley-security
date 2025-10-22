import React from 'react'
import "./contact.css"

function Contact() {
    return (
        // <div>
        //     <div className='contact-section'>
        //         <div className='overlay'></div>
        //         <div className='contact-content'>
        //             Contact Us
        //         </div>
        //     </div>
        // </div>
        <div className="hero-section">
            <img
                src={require("../Assets/contactimg.png")}
                className="hero-img"
                alt="Security Team"
            />
            <div className="overlay"></div>
            <div className="contact-content">
               {/* Contact Us */}
            </div>
        </div>
    )
}

export default Contact