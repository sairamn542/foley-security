import React from "react";
import Slider from "react-slick";
import "./expert.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FaStar } from "react-icons/fa";
import img1 from "../Assets/trainer2.png";
import img2 from "../Assets/trainer3.png";
import img3 from "../Assets/trainer4.png";
import img4 from "../Assets/traier5.png";
import img5 from "../Assets/trainer6.png";

const PrevArrow = ({ onClick }) => (
  <div className="classname-expert-arrow classname-expert-left" onClick={onClick}>
    ❮
  </div>
);

const NextArrow = ({ onClick }) => (
  <div className="classname-expert-arrow classname-expert-right" onClick={onClick}>
    ❯
  </div>
);

export default function Experts() {
  const trainers = [
    { image: img1, name: "Rihana Smith", spec: "Physical Security Trainer", rating: 4.9 },
    { image: img2, name: "Alice Johnson", spec: "Technical Security Trainer", rating: 4.8 },
    { image: img4, name: "Kiara Lee", spec: "Security Consulting Trainer", rating: 4.9 },
    { image: img3, name: "Sofia Brown", spec: "Emergency Response Trainer", rating: 4.7 },
    { image: img5, name: "David Wilson", spec: "Access Control Trainer", rating: 4.8 },
  ];

  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3, // desktop
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } }, // mobile → 1 card
    ],
  };

  return (
    <section className="classname-expert-section">
      <div className="classname-expert-header">
        <h2 className="classname-expert-title">Trusted Trainers for Every Need</h2>
      </div>

      <div className="classname-expert-slider">
        <Slider {...settings}>
          {trainers.map((doc, i) => (
            <div className="classname-expert-card-wrapper" key={i}>
              <div className="classname-expert-card">
                <img src={doc.image} alt={doc.name} className="classname-expert-img" />
                <div className="classname-expert-content">
                  <div className="d-flex justify-content-between">
                    <div className="classname-expert-spec">{doc.spec}</div>
                    <div className="classname-expert-rating">
                      <FaStar color="#ff3c00" size={14} /> {doc.rating}
                    </div>
                  </div>
                  <h3 className="classname-expert-name">{doc.name}</h3>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
}
