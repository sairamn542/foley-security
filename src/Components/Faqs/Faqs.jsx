import React, { useState } from "react";
import "./faqs.css";

function FAQ() {
  const faqs = [
    {
      question: "01. What services does Foly Security and Training Center offer?",
      answer:
        "We provide professional security services and training programs, including manpower supply for residential, corporate, and industrial sectors, as well as certified security guard training and safety awareness courses.",
    },
    {
      question: "02. How do I enroll for training or hire security personnel?",
      answer:
        "You can enroll or request our services through our website, by calling our support line, or by visiting our training center directly.",
    },
    {
      question: "03. Are your training programs government-certified?",
      answer:
        "Yes, our training programs are designed as per PSARA and industry standards, ensuring trainees receive government-approved certification upon successful completion.",
    },
    {
      question: "04. Do you provide placement assistance after training?",
      answer:
        "Yes, we offer 100% placement assistance for our trained candidates across reputed organizations, housing societies, and corporate offices.",
    },
    {
      question: "05. What kind of security personnel do you provide?",
      answer:
        "We provide trained and verified security guards, supervisors, bouncers, lady guards, personal security officers, and event security staff tailored to client requirements.",
    },
    {
      question: "06. Do you offer on-site training or workshops?",
      answer:
        "Yes, we conduct both in-house and on-site security and safety training sessions for organizations, industries, and institutions.",
    },
    {
      question: "07. Is Foly Security available for 24/7 service?",
      answer:
        "Absolutely. Our trained security staff are available round-the-clock to ensure complete safety and protection at your premises.",
    },
    {
      question: "08. What topics are covered in your security training courses?",
      answer:
        "Our courses cover physical security, fire safety, first aid, emergency response, access control, CCTV monitoring, and communication skills.",
    },
    {
      question: "09. Do you provide background verification for guards?",
      answer:
        "Yes, all our personnel undergo a complete background check, police verification, and medical fitness evaluation before deployment.",
    },
    {
      question: "10. Can I get customized security solutions for my premises?",
      answer:
        "Yes, we provide site-specific security assessments and customized deployment plans based on your safety requirements.",
    },
    {
      question: "11. What makes Foly Security different from other agencies?",
      answer:
        "Our strength lies in our professional training standards, strict verification process, experienced management, and commitment to client satisfaction and safety.",
    },
    {
      question: "12. Where is Foly Security and Training Center located and how can I reach you?",
      answer:
        "We are located at Tysley, Birmingham B11 2AL. You can reach us through our contact page for directions, inquiries, and appointments.",
    },
  ];


  const [activeIndex, setActiveIndex] = useState(0);

  function toggleFAQ(index) {
    setActiveIndex(activeIndex === index ? null : index);
  }

  return (
    <div className="faq-wrapper">
      <h2>FAQ</h2>
      <p>Frequently Asked Questions</p>
      <div className="faq-list">
        {faqs.map((faq, index) => (
          <div className="faq-box" key={index}>
            <div
              onClick={() => toggleFAQ(index)}
              className={`faq-header ${activeIndex === index ? "open" : ""}`}
            >
              {faq.question}
            </div>
            <div className={`faq-body ${activeIndex === index ? "open" : ""}`}>
              {faq.answer}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQ;
