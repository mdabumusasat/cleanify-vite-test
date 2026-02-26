import React from "react";
import { Link } from "react-router-dom";
import bannerBg from "../../assets/images/banner/banner-bg2-1.jpg";
import bubbleImg from "../../assets/images/banner/bubble3.png";
import heroShape from "../../assets/images/banner/hero-shape2.png";
import checkIcon from "../../assets/images/icons/check2.svg";

const BannerSection2 = () => {
  return (
    <section className="banner-section-layout2">
      <div className="inner-container">
        <div className="bg-image bg">
          <img src={bannerBg} alt="Banner Background" />
        </div>
        <div className="shape-one bounce-x">
          <img src={bubbleImg} alt="Bubble Shape" />
        </div>
        <div className="shape-two bounce-y">
          <img src={heroShape} alt="Hero Shape" />
        </div>
        <div className="content-box">
          <h1 className="title">Professional Cleaning You Can Trust</h1>
          <div className="bottom-box">
            <div className="features-btn-box">
              <Link to="/" className="features-btn active">
                <img src={checkIcon} alt="Check Icon" />
                <span>Fast & Reliable</span>
              </Link>
              <Link to="/" className="features-btn">
                <img src={checkIcon} alt="Check Icon" />
                <span>Trusted Team</span>
              </Link>
            </div>
            <Link to="/page-about" className="btn-style-three theme-btn">
              <span className="btn-main">Get a Free Quote </span>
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

export default BannerSection2;