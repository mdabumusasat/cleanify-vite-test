import React, { useState } from "react";
import { Link } from "react-router-dom";
import FaqsLogo from "../../assets/images/resource/faq1.png";

const faqs = [
  {
    question: "What types of cleaning services do you offer?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is  a reader will be distracted by the readable",
  },
  {
    question: "How do I book a cleaning service?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is  a reader will be distracted by the readable",
  },
  {
    question: "Are your cleaners trained and background-checked?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is  a reader will be distracted by the readable",
  },
  {
    question: "What’s your cancellation or rescheduling policy?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is  a reader will be distracted by the readable",
  },
  {
    question: "How do I pay for the service?",
    answer:
      "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is  a reader will be distracted by the readable",
  },
];

const FaqsSection = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faqs-section pt-0">
      <div className="auto-container">
        <div className="row">
          <div className="content-column col-xl-5">
            <div className="inner-column">
              <div className="sec-title black mb-50">
                <div className="sub-title">FAQS</div>
                <h2 className="title">
                  Answers to Your Most Common Queries!
                </h2>
              </div>
              <div className="faqs-box">
                <div className="inner-box">
                  <h3 className="title">
                    Have Any Question <br /> on Your Minds?
                  </h3>
                  <Link to="/page-faq" className="theme-btn btn-style-two">
                    Get in Touch
                  </Link>
                  <div className="image">
                    <img src={FaqsLogo} alt="FAQ" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="faqs-column col-xl-7">
            <div className="accordion-style-one">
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
                      onClick={() => toggleFaq(index)}>
                      <span className="number"></span>
                      {faq.question}
                      <div className="icon fa-solid fa-angle-right"></div>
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
      </div>
    </section>
  );
};

export default FaqsSection;