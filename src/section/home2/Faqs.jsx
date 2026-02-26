import React, { useState } from "react";
import { Link } from "react-router-dom";
import FaqImage1 from "../../assets/images/resource/faq2-1.jpg";

const faqs = [
  {
    question: "What types of cleaning services do you offer?",
    answer:
      "We provide residential, commercial, post-construction, and specialized cleaning services tailored to your needs.",
  },
  {
    question: "How do I book a cleaning service?",
    answer:
      "Booking is easy! Just fill out our contact form or call us directly, and our team will schedule your service.",
  },
  {
    question: "Are your cleaners trained and background-checked?",
    answer:
      "Yes! All our cleaners are fully trained, certified, and background-checked for your safety and peace of mind.",
  },
  {
    question: "What’s your cancellation or rescheduling policy?",
    answer:
      "You can cancel or reschedule up to 24 hours before your appointment without any charge. For last-minute changes, please contact us directly.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleAccordion = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faqs-section-layout2">
      <div className="outer-box">
        <div className="auto-container">
          <div className="row">
            <div className="content-column col-lg-7">
              <div className="inner-column">
                <div className="sec-title">
                  <div className="sub-title">FAQs</div>
                  <h2 className="title">
                    Have Questions in Your Mind? Get the Answers Now
                  </h2>
                </div>
                <div className="accordion-style-two">
                  <ul className="accordion-box">
                    {faqs.map((faq, index) => (
                      <li
                        key={index}
                        className={`accordion block ${
                          activeIndex === index ? "active-block" : ""
                        }`}>
                        <div
                          className={`acc-btn ${
                            activeIndex === index ? "active" : ""
                          }`}
                          onClick={() => toggleAccordion(index)}>
                          <span className="number">{index + 1}</span> {faq.question}
                          <div className="icon fa-solid fa-plus"></div>
                        </div>
                        <div
                          className={`acc-content ${
                            activeIndex === index ? "current" : ""
                          }`}>
                          <div className="content">
                            <div className="text">{faq.answer}</div>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <div className="image-column col-lg-5">
              <div className="inner-column">
                <div className="image">
                  <img src={FaqImage1} alt="FAQ" />
                </div>
                <div className="bottom-box">
                  <h3 className="title">Have Any Question on Your Minds?</h3>
                  <Link to="/page-faq" className="theme-btn btn-style-two">
                    Get In Touch
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaqSection;