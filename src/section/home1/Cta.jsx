import React from "react";
import { Link } from "react-router-dom";
import shape2 from "../../assets/images/icons/card1-3.png";
import shape1 from "../../assets/images/icons/card1-4.png";
import mainImage from "../../assets/images/resource/card1-1.png";

const CTASection = () => {
  return (
    <section className="cta-section">
      <div className="auto-container">
        <div className="outer-box">
          <div className="row">
            <div className="content-column col-lg-8">
              <div className="inner-column">
                <h2 className="title">
                  Book Your Professional Cleaning Service Today!
                </h2>
                <Link
                  to="/page-service-details"
                  className="btn-style-three theme-btn">
                  <span className="btn-main">Get in Touch</span>
                  <span className="btn-arrow-right">
                    <i className="fa-light fa-arrow-right"></i>
                  </span>
                </Link>
                <div className="shape-2">
                  <img src={shape2} alt="" />
                </div>
              </div>
            </div>
            <div className="image-column col-lg-4">
              <div className="inner-column">
                <div className="shape-1">
                  <img src={shape1} alt="" />
                </div>
                <div className="image">
                  <img src={mainImage} alt="Cleaning service" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;