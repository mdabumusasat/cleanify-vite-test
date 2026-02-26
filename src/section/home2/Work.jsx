import React from "react";
import { Link } from "react-router-dom";
import workIcon1 from "../../assets/images/icons/work2.svg";
import workIcon2 from "../../assets/images/icons/work3.svg";
import workIcon3 from "../../assets/images/icons/work4.svg";
import workImg1 from "../../assets/images/resource/work2-1.jpg";
import workImg2 from "../../assets/images/resource/work2-2.jpg";
import workImg3 from "../../assets/images/resource/work2-3.jpg";

const workSteps = [
  {
    id: 1,
    step: "Step One",
    icon: workIcon1,
    title: "Book Your Cleaning",
    image: workImg1,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
  {
    id: 2,
    step: "Step Two",
    icon: workIcon2,
    title: "Schedule Your Cleaning",
    image: workImg2,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
  {
    id: 3,
    step: "Step Three",
    icon: workIcon3,
    title: "Enjoy a Clean Home",
    image: workImg3,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
  },
];

const WorkSection2 = () => {
  return (
    <section className="work-section-layout2">
      <div className="auto-container"> 
        <div className="sec-title text-center black mb-50">
          <div className="sub-title">How it Works</div>
          <h2 className="title">
            The Professional <br /> Process Behind Every Shine
          </h2>
        </div>
        {workSteps.map((step) => (
            <div key={step.id} className="work-block-layout2">
                <div className="inner-block mb-0">
                    <div className="step-count">{step.step}</div>
                    <div className="row align-items-center">
                        <div className="col-lg-4 col-sm-6">
                        <div className="title-box">
                            <div className="icon">
                            <img src={step.icon} alt={step.title} />
                            </div>
                            <h4 className="title">
                            <Link to="/page-service-details">{step.title}</Link>
                            </h4>
                        </div>
                        </div>
                        <div className="col-lg-4 col-sm-6">
                        <div className="image-box">
                            <Link to="/page-service-details">
                            <img src={step.image} alt={step.title} />
                            </Link>
                        </div>
                        </div>
                        <div className="col-lg-4">
                        <div className="text">{step.text}</div>
                        </div>
                    </div>
                </div>
            </div>
        ))}
      </div>
    </section>
  );
};

export default WorkSection2;