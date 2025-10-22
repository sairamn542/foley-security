import React from "react";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import "./testimonial.css";
import quote from "../Assets/icon.png";
import user1 from "../Assets/kiran.png";
import user2 from "../Assets/veena.png";

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const testimonials = [
  {
    id: 1,
    name: "Mrs Veena Thomas",
    text: "The React course completely transformed my understanding of frontend development. The instructors were incredibly knowledgeable and the hands-on projects helped me build a strong portfolio. I landed a job as a frontend developer within 2 months of completing the course!",
    img: user2,
  },
  {
    id: 2,
    name: "Mr Kiran Shah",
    text: "As a beginner in programming, the Python course was exactly what I needed. The curriculum was well-structured, starting from basics to advanced concepts. The mentorship and code reviews were invaluable. Now I'm confidently building my own applications!",
    img: user1,
  },
  {
    id: 3,
    name: "Ms Priya Sharma",
    text: "The JavaScript course exceeded my expectations. The real-world projects and industry best practices taught me how to write clean, efficient code. The career support team helped me prepare for interviews and negotiate my first developer role.",
    img: user2,
  },
  {
    id: 4,
    name: "Mr Rajesh Kumar",
    text: "I transitioned from mechanical engineering to web development through the Full Stack course. The comprehensive curriculum covered everything from HTML/CSS to Node.js. The capstone project was a game-changer for my portfolio.",
    img: user1,
  }
];

function TestimonialSection() {
  return (
    <div className="ts-section">
      <h2 className="ts-heading">What Our Learners Say</h2>
      <p className="ts-subheading">Real stories from real students</p>
      
      <div className="ts-slider-container">
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={30}
          slidesPerView={1}
          breakpoints={{
            640: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
            1024: {
              slidesPerView: 2,
            },
          }}
          navigation={{
            nextEl: '.ts-swiper-button-next',
            prevEl: '.ts-swiper-button-prev',
          }}
          pagination={{
            el: '.ts-swiper-pagination',
            clickable: true,
          }}
          autoplay={{
            delay: 5000,
            disableOnInteraction: false,
          }}
          loop={true}
          className="ts-swiper"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.id}>
              <div className="ts-card">
                <div className="ts-card-inner">
                  <img src={quote} alt="quote" className="ts-quote" />
                  <p className="ts-text">{testimonial.text}</p>
                  <div className="ts-user">
                    <img src={testimonial.img} alt={testimonial.name} className="ts-user-img" />
                    <span className="ts-username">{testimonial.name}</span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="ts-swiper-pagination"></div>
      </div>
    </div>
  );
}

export default TestimonialSection;