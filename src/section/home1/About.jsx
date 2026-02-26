import React from "react";
import { Link } from "react-router-dom";
import CounterUp from "../../lib/CounterUp";
import aboutImg from "../../assets/images/resource/about1-1.jpg";
import shape1 from "../../assets/images/icons/shape1.png";

const counters = [
  { value: 4 },
  { value: 98 },
  { value: 17 },
];

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="auto-container">
        <div className="sec-title black">
          <div className="row align-items-end">
            <div className="col-xl-6">
              <div className="sub-title">About Us</div>
              <h2 className="title">
                Redefining Clean for Homes and Businesses
              </h2>
            </div>
            <div className="col-xl-6">
              <div className="text">
                It is a long established fact that a reader will be distracted
                by the readable content of a page when looking at its layout.
                The point of using Lorem Ipsum is that it has a more It is a
                reader will be distracted by the readable.
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className="col-xl-8">
            <div className="image-column">
              <div className="inner-column">
                <div className="image">
                  <img src={aboutImg} alt="About" />
                </div>
                <div className="bottom-box">
                  <Link to="/page-about" className="btn-style-three theme-btn">
                    <span className="btn-main">Discover More</span>
                    <span className="btn-arrow-right">
                      <i className="fa-light fa-arrow-right"></i>
                    </span>
                  </Link>
                  <div
                    className="customer-info anim-fade-move"
                    data-fade-from="right"
                    data-delay="0.05">
                    <div className="count-box">
                      <span className="count-text">
                        <CounterUp end={counters[0].value} />
                      </span>
                    </div>
                    <div className="info">
                      <div className="review">
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                        <i className="fas fa-star"></i>
                      </div>
                      <div className="text">Based on 204 Reviews</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="col-xl-4">
            <div className="experience-column">
              <div className="inner-column">
                <div
                  className="funfact-block-two anim-fade-move"
                  data-fade-from="left">
                  <div className="inner-box">
                    <div className="count-box">
                      <span className="count-text">
                        <CounterUp end={counters[1].value} />
                      </span>
                      %
                    </div>
                    <h6 className="count-title">
                      Clients Satisfied and Repeating
                    </h6>

                    <div className="shape1">
                      <img src={shape1} alt="Shape" />
                    </div>
                  </div>
                </div>
                <div className="experience">
                  <h5 className="title">
                    Years of Work <br /> Experience
                  </h5>
                  <div className="count-box">
                    <span className="count-text">
                      <CounterUp end={counters[2].value} />
                    </span>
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

export default AboutSection;