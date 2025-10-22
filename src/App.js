import './App.css';
import Header from './Components/Header/Header';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Home from './Components/Home/Home';
import Registers from './Components/Register/Registers';
import Marquee from './Components/Marq/Marq';
import { Provider } from 'react-redux';
import { store } from './redux/store';
import Payment from './Components/pages/Payment';
import PaymentSuccess from './Components/pages/Paymentsuccess';
import AboutSection from './Components/AboutusSection/AboutSection';
import MissionVision from './Components/AboutusSection/MissionVision';
import Expertise from './Components/AboutusSection/Expertise';
import Mission from './Components/AboutusSection/Mission';
import Footer from './Components/Footer/Footer';
import CourseSlider from './Components/CoursesSection/Courses';
import WhatToDo from './Components/CoursesSection/Whattodo';
import Contact from './Components/Contact/Contact';
import ContactInfo from './Components/Contact/ContactDetails';
import ContactSection from './Components/Contact/ContactForm';
import Hero from './Components/Services/ServicesHeroSection';
import SecurityServices from './Components/Services/SecurityServices';
import WhyChooseFoly from './Components/Services/WhyChooseFloy';
import wapp from "./Components/Assets/whatsapp.png";
// import home from "./Components/Assets/home.png";
import { useEffect, useState } from 'react';
import { FaChevronUp } from 'react-icons/fa';
import CustomSlider from './Components/CoursesSection/CourseSlider';
function App() {
  const [scrollPercent, setScrollPercent] = useState(0);
  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = (scrollTop / docHeight) * 100;
      setScrollPercent(scrolled);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return (
    <div>
      <Provider store={store}>
        <BrowserRouter>
          <Marquee />
          <Header />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/register' element={<Registers />} />
            <Route path='/aboutus' element={<>
              <AboutSection />
              <MissionVision />
              <Mission />
              <Expertise />
              <Footer />
            </>} />
            <Route path='/courses' element={<>
              <CourseSlider />
              <CustomSlider />
              <WhatToDo />
              <Footer />
            </>} />
            <Route path='/contact' element={<>
              <Contact />
              <ContactInfo />
              <ContactSection />
              <Footer />
            </>} />
            <Route path='/services' element={<>
              <Hero />
              <SecurityServices />
              <WhyChooseFoly />
              <Footer />
            </>} />
            <Route path="/payment" element={<Payment />} />
            <Route path="/payment-success" element={<PaymentSuccess />} />
          </Routes>
          <div className="navigation-icon">
            <a href="https://wa.me/447484691838" target="_blank" rel="noopener noreferrer">
              <img src={wapp} alt="wapp" />
            </a>
            {/* Scroll-to-top arrow with progress */}
            <div className="scroll-top" onClick={scrollToTop}>
              <svg
                className="progress-arrow"
                width="50"
                height="50"
                viewBox="0 0 36 36"
              >
                {/* Circle background */}
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#eee"
                  strokeWidth="2"
                />
                {/* Progress circle */}
                <path
                  d="M18 2.0845
                    a 15.9155 15.9155 0 0 1 0 31.831
                    a 15.9155 15.9155 0 0 1 0 -31.831"
                  fill="none"
                  stroke="#ff3b30"
                  strokeWidth="2"
                  strokeDasharray="100, 100"
                  strokeDashoffset={100 - scrollPercent}
                  strokeLinecap="round"
                />
                {/* Up Arrow */}
                <text
                  x="18"
                  y="22"
                  textAnchor="middle"
                  fontSize="16"
                  fill="#ff3b30"
                  fontWeight="bold"
                >
                  ↑
                  {/* <FaChevronUp /> */}
                </text>
              </svg>
            </div>
          </div>
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;
