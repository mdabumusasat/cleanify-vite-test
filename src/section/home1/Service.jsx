import React from "react";
import { Link } from "react-router-dom";
import shape2 from "../../assets/images/icons/shape2.png";
import checkIcon from "../../assets/images/icons/check1.png";
import cleaner1 from "../../assets/images/icons/cleaner1.svg";
import cleaner4 from "../../assets/images/icons/cleaner4.svg";
import cleaner5 from "../../assets/images/icons/cleaner5.svg";
import featureImg1 from "../../assets/images/resource/features1-1.jpg";
import featureImg2 from "../../assets/images/resource/features1-2.png";
import serviceImg1 from "../../assets/images/resource/service1-1.jpg";
import serviceImg2 from "../../assets/images/resource/service1-2.jpg";
import serviceImg3 from "../../assets/images/resource/service1-3.jpg";

const ServiceSection = () => {
  return (
    <section className="service-section">
      <div className="outer-box">
        <div className="bg-shape tm-gsap-img-parallax">
          <img src={shape2} alt="Shape" />
        </div>
        <div className="auto-container">
          <div className="row">
            <div className="col-xxl-5 col-xl-5">
              <div className="des-portfolio-wrap2">
                <div className="des-portfolio-panel2">
                  <div className="sec-title black mb-50">
                    <div className="sub-title">Service Area</div>
                    <h2 className="title">
                      What We are Offering to Our Potential Client
                    </h2>
                    <div className="text">
                      It is a long established fact that a reader will be
                      distracted by the readable content of a page when looking
                      at its layout. The point of using Lorem Ipsum is that it
                      has a more It is a reader.
                    </div>
                  </div>
                  <div className="features-box">
                    <div className="features-list-box">
                      <div className="row">
                        <div className="col-xl-5">
                          <ul className="features-list">
                            <li>
                              <span className="icon">
                                <img src={checkIcon} alt="Check" />
                              </span>
                              Eco-Friendly
                            </li>
                            <li>
                              <span className="icon">
                                <img src={checkIcon} alt="Check" />
                              </span>
                              Quick Service
                            </li>
                          </ul>
                        </div>
                        <div className="col-xl-7">
                          <ul className="features-list">
                            <li>
                              <span className="icon">
                                <img src={checkIcon} alt="Check" />
                              </span>
                              Affordable
                            </li>
                            <li>
                              <span className="icon">
                                <img src={checkIcon} alt="Check" />
                              </span>
                              Certified Cleaners
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                    <div className="image-box">
                      <div className="image1">
                        <img src={featureImg1} alt="Feature" />
                      </div>
                      <div className="image2">
                        <img src={featureImg2} alt="Feature" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-xxl-6 col-xl-7 offset-xxl-1">
              <div className="service-block">
                <div className="inner-block">
                  <div className="icon">
                    <img src={cleaner5} alt="Office Cleaning" />
                  </div>
                  <h4 className="title">
                    <Link to="page-service-details">Office Cleaning</Link>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <Link to="page-service-details" className="theme-btn btn-style-two">
                    Learn More
                  </Link>
                  <div className="image-box">
                    <img src={serviceImg3} alt="Service" />
                  </div>
                </div>
              </div>
              <div className="service-block">
                <div className="inner-block">
                  <div className="icon">
                    <img src={cleaner4} alt="Home Cleaning" />
                  </div>
                  <h4 className="title">
                    <Link to="page-service-details">Home Cleaning</Link>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <Link to="page-service-details" className="theme-btn btn-style-two">
                    Learn More
                  </Link>
                  <div className="image-box">
                    <img src={serviceImg2} alt="Service" />
                  </div>
                </div>
              </div>
              <div className="service-block">
                <div className="inner-block">
                  <div className="icon">
                    <img src={cleaner1} alt="Window Cleaning" />
                  </div>
                  <h4 className="title">
                    <Link to="page-service-details">Window Cleaning</Link>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <Link to="page-service-details" className="theme-btn btn-style-two">
                    Learn More
                  </Link>
                  <div className="image-box">
                    <img src={serviceImg1} alt="Service" />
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

export default ServiceSection;