import React from 'react';
import Slider from 'react-slick';
import './securitybackend.css';

import adithyaLogo from "../Assets/hs1.png"
import kamalaLogo from "../Assets/hs2.png"
import novacareLogo from "../Assets/hs3.png"
import birthrightLogo from "../Assets/hs4.png"

function SecurityBackend() {
    const hospitals = [
        { name: 'SHRI ADITHYA Hospitals', logo: adithyaLogo },
        { name: 'SRESHTA SRI KAMALA HOSPITALS', logo: kamalaLogo },
        { name: 'NOVACARE HOSPITALS', logo: novacareLogo },
        { name: 'BirthRight BY RAINBOW HOSPITALS', logo: birthrightLogo },
        { name: 'BirthRight BY RAINBOW HOSPITALS', logo: birthrightLogo }
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 1000,
        slidesToShow: 4,
        slidesToScroll: 2,
        autoplay: true,
        autoplaySpeed: 2000,
        arrows: false,
        responsive: [
            {
                breakpoint: 1024,
                settings: { slidesToShow: 2 }
            },
            {
                breakpoint: 600,
                settings: { slidesToShow: 1 }
            }
        ]
    };

    return (
        <div className='hb-container'>
            <div className='hb'>
                <h2>Your Security, Our Mission.</h2>
                <p>
                   We are your trusted link for effective security solutions. Our expertise is dedicated to safeguarding what matters most—your people, property, and peace of mind. We partner with top organizations to provide seamless, reliable, and advanced security services.
                </p>
                <Slider {...settings}>
                    {hospitals.map((hospital, index) => (
                        <div key={index} className="hospital-card">
                            <img src={hospital.logo} alt={hospital.name} />
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
}

export default SecurityBackend;
