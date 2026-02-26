import React from "react";
import { Link } from "react-router-dom";
import bgShape from "../../assets/images/background/background-shape1.png";
import bubble1 from "../../assets/images/icons/bubble1.png";
import bubble2 from "../../assets/images/icons/bubble2.png";
import serviceIcon1 from "../../assets/images/icons/service2-1.svg";
import serviceIcon2 from "../../assets/images/icons/service2-2.svg";
import serviceIcon3 from "../../assets/images/icons/service2-3.svg";
import whyChooseImg from "../../assets/images/resource/why-choose1.jpg";
import awardLogo1 from "../../assets/images/resource/why-choose1.png";
import awardLogo2 from "../../assets/images/resource/why-choose2.png";

const WhyChooseUsSection = () => {
  return (
    <section className="why-choose-us-section">
      <div className="outer-box">
        <div className="bg-shape bg">
          <img src={bgShape} alt="Background Shape" />
        </div>
        <div className="shape1 bounce-y">
          <img src={bubble1} alt="Bubble" />
        </div>
        <div className="shape2 bounce-x">
          <img src={bubble2} alt="Bubble" />
        </div>
        <div className="shape3 bounce-y">
          <img src={bubble1} alt="Bubble" />
        </div>
        <div className="shape4 bounce-x">
          <img src={bubble2} alt="Bubble" />
        </div>
        <div className="auto-container">
          <div className="row align-items-end">
            <div className="col-xl-6">
              <div className="sec-title mb-50">
                <div className="sub-title">Why Choose Us</div>
                <h2 className="title">
                  Why We’re Committed to Excellence in Every Clean
                </h2>
              </div>
              <div className="service-block-two">
                <div className="inner-block">
                  <div className="service-box">
                    <div className="inner-box">
                        <div className="icon">
                            <img src={serviceIcon1} alt="Trained Professionals" />
                        </div>
                        <div className="content">
                            <h4 className="title">
                            <Link to="page-service-details">
                                Trained Professionals
                            </Link>
                            </h4>
                            <div className="text">
                            It is a long established fact that a reader will be by
                            the readable content of a page.
                            </div>
                        </div>
                    </div>
                  </div>
                  <div className="service-box">
                    <div className="inner-box">
                      <div className="icon">
                        <img src={serviceIcon2} alt="Eco-Friendly Products" />
                      </div>
                      <div className="content">
                        <h4 className="title">
                          <Link to="page-service-details">
                            Eco-Friendly Products
                          </Link>
                        </h4>
                        <div className="text">
                          It is a long established fact that a reader will be by
                          the readable content of a page.
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="service-box">
                    <div className="inner-box mb-0 pb-0 border-0">
                      <div className="icon">
                        <img
                          src={serviceIcon3}
                          alt="Guaranteed Satisfaction"
                        />
                      </div>
                      <div className="content">
                        <h4 className="title">
                          <Link to="page-service-details">
                            Guaranteed Satisfaction
                          </Link>
                        </h4>
                        <div className="text">
                          It is a long established fact that a reader will be by
                          the readable content of a page.
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="image-column col-xl-6">
              <div className="inner-column">
                <div className="image">
                  <img src={whyChooseImg} alt="Why Choose Us" />
                </div>
                <div className="bottom-box">
                  <div className="text2">
                    Award Winning Cleaning Service Company
                  </div>
                  <div className="logo">
                    <img src={awardLogo1} alt="Award Logo" />
                  </div>
                  <div className="logo">
                    <img src={awardLogo2} alt="Award Logo" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;