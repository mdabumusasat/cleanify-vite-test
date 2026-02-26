import React from "react";

import quoteIcon from "../assets/images/icons/quote1.svg";
import avatar from "../assets/images/resource/testi-1.jpg";

const testimonials = [
  {
    name: "Stiven Dowson",
    role: "Customer",
    text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!",
    rating: 5,
  },
  {
    name: "Stiven Dowson",
    role: "Customer",
    text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!",
    rating: 5,
  },
  {
    name: "Stiven Dowson",
    role: "Customer",
    text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!",
    rating: 5,
  },
  {
    name: "Stiven Dowson",
    role: "Customer",
    text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!",
    rating: 5,
  },
];

const TeamTestimonials = () => {
  return (
    <section className="team-section-layout2">
      <div className="container">
        <div className="row">
          {testimonials.map((item, index) => (
            <div className="col-lg-6" key={index}>
              <div className="testimonial-block-layout2 mb-20">
                <div className="inner-block">
                  <div className="quote-icon">
                    <img src={quoteIcon} alt="quote" />
                  </div>
                  <div className="text">{item.text}</div>
                  <div className="author-info">
                    <div className="info-box">
                      <div className="thumb">
                        <img src={avatar} alt={item.name} />
                      </div>
                      <div className="info">
                        <h5 className="name">{item.name}</h5>
                        <h6 className="designation">{item.role}</h6>
                      </div>
                    </div>
                    <div className="review">
                      {[...Array(item.rating)].map((_, i) => (
                        <i
                          key={i}
                          className="fa-sharp fa-solid fa-star"
                        ></i>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TeamTestimonials;