import React from "react";
import { Link } from "react-router-dom";
import bannerShape1 from "../../assets/images/banner/banner-shape1.png";
import bannerShape2 from "../../assets/images/banner/banner-shape2.png";
import bannerShape3 from "../../assets/images/banner/banner-shape3.png";
import heroThumb from "../../assets/images/banner/hero-thumb.png";
import heroShape1 from "../../assets/images/banner/hero-shape1.png";
import bubble1 from "../../assets/images/banner/bubble1.png";
import bubble2 from "../../assets/images/banner/bubble2.png";

const BannerSection = () => {
  return (
    <section className="banner-section">
      <div className="bg-shape tm-gsap-img-parallax">
        <img src={bannerShape1} alt="Banner Shape 1" />
      </div>
      <div className="bg-shape2 bounce-x">
        <img src={bannerShape2} alt="Banner Shape 2" />
      </div>
      <div className="bg-shape3 animation__rotateY">
        <img src={bannerShape3} alt="Banner Shape 3" />
      </div>
      <div className="auto-container">
        <div className="content-box">
          <h1 className="title">
            A Cleaner Space <span>Starts Here</span>
          </h1>
          <div className="bottom-box">
            <div className="text">
              It is a long established fact that a reader will be distracted by
              the readable content of a page when looking at its layout. The
              point of using Lorem Ipsum is that it has a more.
            </div>
            <Link to="/page-about" className="btn-style-three theme-btn">
              <span className="btn-main">Get a Free Quote</span>
              <span className="btn-arrow-right">
                <i className="fa-light fa-arrow-right"></i>
              </span>
            </Link>
          </div>
        </div>
        <div className="hero-thumb">
          <div className="image1">
            <img src={heroThumb} alt="Hero" />
          </div>
          <div className="shape1 animation__rotateY">
            <img src={heroShape1} alt="Hero Shape" />
          </div>
          <div className="bubble-shape1 bounce-y">
            <img src={bubble1} alt="Bubble 1" />
          </div>
          <div className="bubble-shape2 bounce-x">
            <img src={bubble2} alt="Bubble 2" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default BannerSection;