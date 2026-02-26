import React from "react";
import { Link } from "react-router-dom";
import shape5 from "../../assets/images/icons/shape5.png";
import shape3 from "../../assets/images/icons/shape3.png";
import workImg1 from "../../assets/images/resource/work1-1.jpg";
import workImg2 from "../../assets/images/resource/work1-2.jpg";
import workImg3 from "../../assets/images/resource/work1-3.jpg";
import workImg4 from "../../assets/images/resource/work1-4.jpg";

const WorkSection = () => {
  return (
    <section className="work-section">
      <div className="inner-container">
        <div className="shape-one bounce-x">
          <img src={shape5} alt="Shape" />
        </div>
        <div className="shape-three bounce-x">
          <img src={shape3} alt="Shape" />
        </div>
        <div className="auto-container">
          <div className="sec-title text-center black">
            <div className="sub-title">How it Work</div>
            <h2 className="title">
              The Professional <br /> Process Behind Every Shine
            </h2>
          </div>
          <div className="outer-box">
            <div className="row">
              <div className="work-block col-lg-4 col-md-6">
                <div className="inner-block">
                  <div className="icon">
                    <i className="fa-solid fa-calendar"></i>
                  </div>
                  <h4 className="title">Book Your Cleaning</h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <div className="step-count">Step One</div>
                </div>
              </div>
              <div className="work-block col-lg-4 col-md-6">
                <div className="inner-block">
                  <div className="icon">
                    <i className="fa-solid fa-users"></i>
                  </div>
                  <h4 className="title">Our Team Gets to Work</h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <div className="step-count">Step Two</div>
                </div>
              </div>
              <div className="work-block col-lg-4 col-md-6">
                <div className="inner-block mb-0">
                  <div className="icon">
                    <i className="fa-solid fa-broom"></i>
                  </div>
                  <h4 className="title">Enjoy a Spotless Space</h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <div className="step-count">Step Three</div>
                </div>
              </div>
            </div>
          </div>
          <div className="bottom-box">
            <div className="images">
              <img src={workImg1} alt="Work" />
              <img src={workImg2} alt="Work" />
              <img src={workImg3} alt="Work" />
              <img src={workImg4} alt="Work" />
            </div>
            <h5 className="mb-0">
              Elevate Your Space with Professional Cleaning
            </h5>
            <Link to="/service-details" className="btn-style-three theme-btn">
              <span className="btn-main">Discover More</span>
              <span className="btn-arrow-right">
                <i className="fa-light fa-arrow-right"></i>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkSection;