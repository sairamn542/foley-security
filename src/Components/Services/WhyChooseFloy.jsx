import { FaCheckCircle } from "react-icons/fa";
import "./whychoosefoly.css";
import award1 from '../Assets/award1.png'
import award2 from '../Assets/award2.png'
import award3 from '../Assets/award3.png'
import award4 from '../Assets/award4.png'
const WhyChooseFoly = () => {
  return (
    <div className="why-choose">
      <div className="why-container">
        {/* Left Side */}
        <div className="why-left">
          <h3>Why Choose Foly?</h3>
          <ul>
            <li><FaCheckCircle className="check" /> Certified: State Licensed & Accredited</li>
            <li><FaCheckCircle className="check" /> Experienced: Over 15 Years Tri State Area</li>
            <li><FaCheckCircle className="check" /> Expert Instructors: Law Enforcement & Military, Tech Cap.</li>
          </ul>
        </div>

        {/* Middle */}
        <div className="why-middle">
          <div className="badge">FOLY</div>
          <div className="award">🏆 Best Security Award 2025</div>
          <p>Foly provided top-tier training for our team.</p>
        </div>

        {/* Right (logo grid placeholder) */}
        <div className="why-right">
          <div className="logos">
            <div className="logo-box"><img src={award1} /></div>
            <div className="logo-box"><img src={award2} /></div>
            <div className="logo-box"><img src={award3} /></div>
            <div className="logo-box"><img src={award4} /></div>
          </div>
        </div>
      </div>

      {/* Call To Action Form */}
      <div className="cta-box">
        <h3>Final Call to Action</h3>
        <h2>Ready to Enhance Your Safety?</h2>
        <form className="cta-form">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone" required />
          <textarea placeholder="Message"></textarea>
          <button type="submit" className="btn blue">Get a Free Consultation</button>
        </form>
      </div>
    </div>
  );
};

export default WhyChooseFoly;
