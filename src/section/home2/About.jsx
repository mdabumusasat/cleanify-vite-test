import React from "react";
import { Link } from "react-router-dom";
import CounterUp from "../../lib/CounterUp";
import aboutImg1 from "../../assets/images/icons/shape6.png";
import aboutImg2 from "../../assets/images/resource/about2-2.jpg";
import aboutImg3 from "../../assets/images/resource/about2-1.jpg";
import IconImage1 from "../../assets/images/icons/check1.png";


const counters = [
  { value: 320 },
  { value: 29 },
];

const aboutFeatures = [
  {
    id: 1,
    title: "Flexible Scheduling",
    text: "It is a long established fact that a reader will be distracted by the readable content",
    icon: IconImage1,
  },
  {
    id: 2,
    title: "Trained & Trusted Cleaners",
    text: "It is a long established fact that a reader will be distracted by the readable content",
    icon: IconImage1,
  },
];

const AboutSection2 = () => {
  return (
    <section className="about-section-layout2">
      <div className="outer-box">
        <div className="shape-one">
          <img src={aboutImg1} alt="shape" />
        </div>
        <div className="auto-container">
          <div className="sec-title black mb-50">
            <div className="sub-title">About Us</div>
            <h2 className="title">Redefining Clean for <br /> Homes and Businesses</h2>
          </div>
          <div className="row">
            <div className="col-xl-4 col-lg-5">
              <div className="experience-box">
                <div className="inner-box">
                  <div className="image">
                    <img src={aboutImg2} alt="About" />
                  </div>
                  <div className="experience">
                    <h2 className="count-box">
                      <span className="count-text"><CounterUp end={counters[0].value} /></span>+
                    </h2>
                    <h6 className="title">
                      Worldwide Over 320+ <br />Completed <br />Project
                    </h6>
                  </div>
                </div>
              </div>
            </div>
            <div className="service-column col-xl-5 col-lg-7">
              <div className="inner-column">
                {aboutFeatures.map((feature) => (
                  <div key={feature.id} className="service-block2">
                    <div className="inner-box">
                      <div className="icon">
                        <img src={feature.icon} alt={feature.title} />
                      </div>
                      <div className="content">
                        <h5 className="title">{feature.title}</h5>
                        <div className="text">{feature.text}</div>
                      </div>
                    </div>
                  </div>
                ))}
                <div className="bottom-box">
                  <Link className="btn-style-three theme-btn" href="/page-about">
                    <span className="btn-main">Discover More</span>
                    <span className="btn-arrow-right">
                      <i className="fa-light fa-arrow-right"></i>
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="experience-box2">
          <div className="inner-box">
            <div className="image">
              <img src={aboutImg3} alt="Experience" />
            </div>
            <div className="experience2">
              <h6 className="title mb-0">Years of <br />experience</h6>
              <h1 className="count-box">
                <span className="count-text"><CounterUp end={counters[1].value} /></span>+
              </h1>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection2;