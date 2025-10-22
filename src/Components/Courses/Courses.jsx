import React from "react";
import Slider from "react-slick";
import "./courses.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import img1 from "../Assets/1cctv-ope.png"
import img2 from "../Assets/2firstaid.png"
import img3 from "../Assets/3doorsupervisor.png"
import img4 from "../Assets/4dsrdoorsupervisor.png"
import img5 from "../Assets/5cscscardrenewal.png"
import img6 from "../Assets/6cscscardtraining.png"
import img7 from "../Assets/7foodhigenecourse.png"
import img8 from "../Assets/8foodhigene.png"
import img9 from "../Assets/9cvit.png"
import img10 from "../Assets/10closeprotection.png"
import img11 from "../Assets/11bankmantraffic.png"
import { addCourse } from "../../redux/cartSlice";
import { useDispatch } from "react-redux";

const data = [
  { img: img1, title: "CCTV Operator Training", price: 249, details: "3 days training course", id: "cctv-operator-training", pricePercentage: "9.43%" },
  { img: img2, title: "First Aid at Work", price: 149, details: "Training course", id: "first-aid-at-work", pricePercentage: "5.64%" },
  { img: img3, title: "Door Supervisor Training", price: 349, details: "6 days study + 1 day ‘First Aid’", id: "door-supervisor-training", pricePercentage: "13.22%" },
  { img: img4, title: "DSR Door Supervisor (Refresher Course)", price: 249, details: "2 days study + 1 day for ‘First Aid’", id: "dsr-door-supervisor-refresher", pricePercentage: "9.43%" },
  { img: img5, title: "CSCS Card Renewal", price: 150, details: "1 hour training course", id: "cscs-card-renewal", pricePercentage: "5.68%" },
  { img: img6, title: "CSCS Card Training Course", price: 349, details: "1 day training course", id: "cscs-card-training", pricePercentage: "13.22%" },
  { img: img7, title: "Food & Hygiene Course - Level 2", price: 75, details: "Half a day training course", id: "food-hygiene-level-2", pricePercentage: "2.84%" },
  { img: img8, title: "Food & Hygiene Course - Level 3", price: 120, details: "Full day training course", id: "food-hygiene-level-3", pricePercentage: "4.55%" },
  { img: img9, title: "CVIT Course", price: 300, details: "3 days training course", id: "cvit-course", pricePercentage: "11.36%" },
  { img: img10, title: "Close Protection Top Up’s", price: 550, details: "5 days training course", id: "close-protection-topup", pricePercentage: "20.83%" },
  { img: img11, title: "Level 2 Bankman Traffic Marshal", price: 100, details: "Half a day training course", id: "bankman-traffic-marshal", pricePercentage: "3.79%" },
];

const PrevArrow = ({ onClick }) => (
  <div className="custom-arrow left-arrow" onClick={onClick}>
    &#10094;
  </div>
);

const NextArrow = ({ onClick }) => (
  <div className="custom-arrow right-arrow" onClick={onClick}>
    &#10095;
  </div>
);

function Categories() {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      },
    ],
  };

  const dispatch = useDispatch();

  const handleAddToCart = (course) => {
    dispatch(addCourse(course));
  };

  return (
    <div className="category-section">
      <h3>Empowering Tomorrow's Leaders</h3>
      <p>Your education deserves nothing less than focused expertise.</p>
      <Slider {...settings} className="category-slider">
        {data.map((ele, ind) => (
          <div className="course-card" key={ele.id}>
            <div className="icon-wrap">
              <img src={ele.img} alt={ele.title} />
            </div>
            <div className="course-title">{ele.title}</div>
            <div className="course-price">£{ele.price}</div>
            <button
              className="add-btn"
              onClick={() => handleAddToCart(ele)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </Slider>
    </div>
  );
}

export default Categories;