import React from "react";
import ServicesImage1 from "../assets/images/icons/cleaner3.svg";
import ServicesImage2 from "../assets/images/icons/cleaner6.svg";
import ServicesImage3 from "../assets/images/icons/cleaner7.svg";

const services = [
  {
    id: 1,
    icon: ServicesImage1,
    title: "Trained Professionals",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
  {
    id: 2,
    icon: ServicesImage3,
    title: "Eco-Friendly Products",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
  {
    id: 3,
    icon: ServicesImage2,
    title: "Guaranteed Satisfaction",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
  {
    id: 4,
    icon: ServicesImage3,
    title: "Eco-Friendly Products",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
  {
    id: 5,
    icon: ServicesImage1,
    title: "Trained Professionals",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
  {
    id: 6,
    icon: ServicesImage2,
    title: "Guaranteed Satisfaction",
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout",
  },
];

const ServicesSection = () => {
  return (
    <section className="services-section pt-100 pb-100">
      <div className="container">
        <div className="row g-20">
          {services.map((service) => (
            <div
              key={service.id}
              className="service-box-layout2 col-xl-4 col-md-6 mb-20">
              <div className="inner-box">
                <div className="shape-1"></div>
                <div className="icon">
                  <img src={service.icon} alt={service.title} />
                </div>
                <h4 className="title">{service.title}</h4>
                <div className="text">{service.text}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;