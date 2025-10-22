import React, { useState, useRef, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCourse } from "../../redux/cartSlice";
import "./courseslider.css";

// Import your images
import img1 from "../Assets/dst.png";
import img2 from "../Assets/dsr.png";
import img3 from "../Assets/cctvoper.png";
import img4 from "../Assets/smg.png";
import img5 from "../Assets/fsar.png";
import img6 from "../Assets/faet.png";
import img7 from "../Assets/csss.png";
import img8 from "../Assets/est.png";
import img9 from "../Assets/cmt.png";
import img10 from "../Assets/sot.png";

const courseData = [
  {
    img: img1,
    title: "Level 2 Door Supervisor Training",
    duration: "1 day First Aid + 6 days Course",
    price: "£350",
    deposit: "£100 Deposit",
    onDay: "£250 On the day",
    id: "door-supervisor"
  },
  {
    img: img2,
    title: "Level 2 Door Supervisor Refresher",
    duration: "1 day First Aid + 2 days Course",
    price: "£250",
    deposit: "£100 Deposit",
    onDay: "£150 On the day",
    id: "door-supervisor-refresher"
  },
  {
    img: img3,
    title: "Level 2 CCTV Operative Training",
    duration: "1 day First Aid + 2 days Course",
    price: "£250",
    deposit: "£100 Deposit",
    onDay: "£150 On the day",
    id: "cctv-training"
  },
  {
    img: img4,
    title: "Level 3 Security Management Training",
    duration: "3 days Course + First Aid",
    price: "£450",
    deposit: "£150 Deposit",
    onDay: "£300 On the day",
    id: "security-management"
  },
  {
    img: img5,
    title: "Fire Safety & Awareness Training",
    duration: "1 day Training",
    price: "£120",
    deposit: "£50 Deposit",
    onDay: "£70 On the day",
    id: "fire-safety"
  },
  {
    img: img6,
    title: "First Aid Emergency Training",
    duration: "1 day Training",
    price: "£130",
    deposit: "£50 Deposit",
    onDay: "£80 On the day",
    id: "first-aid"
  },
  {
    img: img7,
    title: "Customer Service for Security Staff",
    duration: "1 day Training",
    price: "£100",
    deposit: "£40 Deposit",
    onDay: "£60 On the day",
    id: "customer-service"
  },
  {
    img: img8,
    title: "Event Security Training",
    duration: "2 days Course + First Aid",
    price: "£280",
    deposit: "£100 Deposit",
    onDay: "£180 On the day",
    id: "event-security"
  },
  {
    img: img9,
    title: "Conflict Management Training",
    duration: "1 day Training",
    price: "£150",
    deposit: "£60 Deposit",
    onDay: "£90 On the day",
    id: "conflict-management"
  },
  {
    img: img10,
    title: "Surveillance & Observation Training",
    duration: "2 days Course",
    price: "£200",
    deposit: "£80 Deposit",
    onDay: "£120 On the day",
    id: "surveillance-training"
  }
];



function CustomSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slidesToShow, setSlidesToShow] = useState(4);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const sliderRef = useRef(null);
  const autoPlayRef = useRef(null);
  const dispatch = useDispatch();

  // Handle responsive slides
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1200) {
        setSlidesToShow(5);
      } else if (window.innerWidth >= 1024) {
        setSlidesToShow(4);
      } else if (window.innerWidth >= 768) {
        setSlidesToShow(3);
      } else if (window.innerWidth >= 480) {
        setSlidesToShow(2);
      } else {
        setSlidesToShow(1);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlaying) {
      autoPlayRef.current = setInterval(() => {
        nextSlide();
      }, 2500);
    }

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [isAutoPlaying, slidesToShow]);

  const nextSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex >= courseData.length - slidesToShow ? 0 : prevIndex + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex <= 0 ? courseData.length - slidesToShow : prevIndex - 1
    );
  };

  const handleAddToCart = (course) => {
    dispatch(addCourse(course));
  };

  return (
    <div className="cs-slider-section">
      <div className="cs-slider-header">
        <h3 className="cs-slider-title">Empowering Tomorrow's Leaders</h3>
        <p className="cs-slider-subtitle">
          Your education deserves nothing less than focused expertise.
        </p>
      </div>

      <div
        className="cs-slider-container"
        ref={sliderRef}
      >
        <button className="cs-slider-arrow cs-slider-arrow-prev" onClick={prevSlide}>
          &#10094;
        </button>

        <div className="cs-slider-wrapper">
          <div
            className="cs-slider-track"
            style={{
              transform: `translateX(-${currentIndex * (100 / slidesToShow)}%)`,
            }}
          >
            {courseData.map((course) => (
              <div
                key={course.id}
                className="cs-slider-slide"
                style={{
                  flex: `0 0 ${100 / slidesToShow}%`,
                }}
              >
                <div className="cs-course-card">
                  <div className="cs-course-image-container">
                    <img
                      src={course.img}
                      alt={course.title}
                      className="cs-course-image"
                    />
                  </div>
                  <div className="cs-course-content">
                    <h4 className="cs-course-name">{course.title}</h4>
                    <div className="cs-course-duration">{course.duration}</div>
                    <div className="cs-course-price-section">
                      <span className="cs-course-price-main">{course.price}</span>
                      <span className="cs-course-price-detail">{course.deposit} & {course.onDay}</span>
                    </div>
                    <button
                      className="cs-add-to-cart-button"
                      onClick={() => handleAddToCart(course)}
                    >
                      Book Now
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="cs-slider-arrow cs-slider-arrow-next" onClick={nextSlide}>
          &#10095;
        </button>
      </div>
    </div>
  );
}

export default CustomSlider;
