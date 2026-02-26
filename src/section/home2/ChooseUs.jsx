import React from "react";
import CounterUp from "../../lib/CounterUp";
import bgShape from "../../assets/images/background/why-choose-shape1.png";
import experienceImg from "../../assets/images/resource/why-choose2-2.jpg";
import icon1 from "../../assets/images/icons/cleaner3.svg";
import icon2 from "../../assets/images/icons/cleaner7.svg";
import icon3 from "../../assets/images/icons/cleaner6.svg";
import serviceExtra from "../../assets/images/resource/service2-2.png";

const counters = [
  { value: 5000 },
];

const features = [
  {
    type: "experience",
    img: experienceImg,
    count: 5000,
    title: "Installations and repairs completed <br />successfully.",
  },
  {
    type: "feature",
    icon: icon1,
    title: "Trained Professionals",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
  {
    type: "feature",
    icon: icon2,
    title: "Eco-Friendly Products",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
  {
    type: "feature",
    icon: icon3,
    title: "Guaranteed Satisfaction",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="why-choose-us-layout2">
      <div className="bg-shape bg tm-gsap-img-parallax">
        <img src={bgShape} alt="Background Shape" />
      </div>
      <div className="auto-container">
        <div className="sec-title black">
          <div className="row align-items-end">
            <div className="col-xl-6">
              <div className="sub-title">Why Choose Us</div>
              <h2 className="title">
                Why We’re Committed to Excellence in Every Clean
              </h2>
            </div>
            <div className="col-xl-6">
              <div className="text">
                It is a long established fact that a reader will be distracted by
                the readable content of a page when looking at its layout. The
                point of using Lorem Ipsum is that it has a moreIt is a reader
                will be distracted by the readable
              </div>
            </div>
          </div>
        </div>
        <div className="row g-24">
          {features.map((feature, idx) => {
            if (feature.type === "experience") {
              return (
                <div key={idx} className="col-lg-4 col-md-6">
                  <div className="experience-box">
                    <div className="inner-box">
                      <div className="image">
                        <img src={feature.img} alt="Experience" />
                      </div>
                      <div className="experience">
                        <h2 className="count-box">
                          <span className="count-text">
                            <CounterUp end={counters[0].value} />
                          </span>
                          +
                        </h2>
                        <h6
                          className="title"
                          dangerouslySetInnerHTML={{ __html: feature.title }}
                        ></h6>
                      </div>
                    </div>
                  </div>
                </div>
              );
            }
            if (feature.type === "feature") {
              return (
                <div key={idx} className="service-box-layout2 col-lg-4 col-md-6">
                  <div className="inner-box">
                    <div className="shape-1"></div>
                    <div className="icon">
                      <img src={feature.icon} alt={feature.title} />
                    </div>
                    <h4 className="title">{feature.title}</h4>
                    <div className="text">{feature.text}</div>
                  </div>
                </div>
              );
            }
            return null;
          })}
          <div className="service-box-layout2 col-lg-8">
            <div className="image2">
              <img src={serviceExtra} alt="Service" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;