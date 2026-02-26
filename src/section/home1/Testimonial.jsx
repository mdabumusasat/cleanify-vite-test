import React, { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/thumbs";
import testimonialBg from "../../assets/images/background/testimonial2.png";
import shape7 from "../../assets/images/icons/shape7.png";
import shape8 from "../../assets/images/icons/shape8.png";
import shape9 from "../../assets/images/icons/shape9.png";
import t1 from "../../assets/images/resource/testimonial1-1.jpg";
import t2 from "../../assets/images/resource/testimonial1-2.jpg";
import t3 from "../../assets/images/resource/testimonial1-3.jpg";
import CounterUp from "../../lib/CounterUp";

const counters = [
  { value: 12200 },
  { value: 1200 },
  { value: 98 },
  { value: 35 },
];

const testimonials = [
  {
    thumb: t1,
    rating: "Rated 4.8/ by 1300+ Happy Customer",
    text:
      "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail.",
    name: "James Parker",
    designation: "Operations Lead at Agency",
  },
  {
    thumb: t2,
    rating: "Rated 3.8/ by 1300+ Happy Customer",
    text:
      "I’m beyond impressed with their cleaning service! The team arrived on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail.",
    name: "Stiven Dowson",
    designation: "Operations Lead at Agency",
  },
  {
    thumb: t3,
    rating: "Rated 4.5/ by 1300+ Happy Customer",
    text:
      "I’m beyond impressed with cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail.",
    name: "James Parker",
    designation: "Operations Lead at Agency",
  },
];

const TestimonialSection = ({ className = "" }) => {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <section className={`testimonial-section ${className}`}>
      <div className="outer-box">
        <div className="bg-image bg">
          <img src={testimonialBg} alt="testimonial background" />
        </div>
        <div className="shape-one bounce-x">
          <img src={shape7} alt="" />
        </div>
        <div className="shape-two bounce-y">
          <img src={shape8} alt="" />
        </div>
        <div className="shape-three bounce-x">
          <img src={shape9} alt="" />
        </div>
        <div className="auto-container">
          <div className="sec-title text-center mb-50">
            <div className="sub-title">Testimonials</div>
            <h2 className="title">
              The Best Customers <br /> Says About Our Action
            </h2>
            <div className="text">
              Here's what happy customers are saying about our top-rated cleaning
              service
            </div>
          </div>
          <div className="testimonial-block">
            <div className="inner-block">
              <div className="row g-0 align-items-center">
                <div className="col-lg-5">
                  <Swiper
                    onSwiper={setThumbsSwiper}
                    slidesPerView={3}
                    spaceBetween={15}
                    watchSlidesProgress
                    className="swiper-pagination-thumbs">
                    {testimonials.map((item, index) => (
                      <SwiperSlide key={index}>
                        <div className="image">
                          <img src={item.thumb} alt="testimonial thumb" />
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
                <div className="col-lg-7">
                  <Swiper
                    modules={[Pagination, Thumbs]}
                    pagination={{ clickable: true }}
                    thumbs={{ swiper: thumbsSwiper }}
                    className="testimonial-slider">
                    {testimonials.map((item, index) => (
                      <SwiperSlide key={index}>
                        <div className="testimonial-content">
                          <div className="content-box">
                            <div className="inner-box">
                              <div className="review">
                                {[...Array(5)].map((_, i) => (
                                  <i key={i} className="fas fa-star"></i>
                                ))}
                              </div>

                              <h5 className="text2">{item.rating}</h5>
                              <div className="text">{item.text}</div>

                              <div className="info">
                                <h5 className="name">{item.name}</h5>
                                <div className="designation">
                                  {item.designation}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </div>
            </div>
          </div>
          {/* Fun Facts */}
          <div className="funfact-area">
            <div className="row g-0">
              <div className="col-lg-3 col-md-6">
                <div className="funfact-block anim-fade-move" data-fade-from="left">
                  <div className="inner-box">
                    <div className="count-box"><span className="count-text"><CounterUp end={counters[0].value} /></span>+</div>
                    <h5 className="count-title">Businesses Using <br/>Our Platform</h5>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="funfact-block anim-fade-move" data-fade-from="left">
                  <div className="inner-box">
                    <div className="count-box"><span className="count-text"><CounterUp end={counters[1].value} /></span>+</div>
                    <h5 className="count-title">Businesses Using <br/>Our Platform</h5>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="funfact-block anim-fade-move" data-fade-from="left">
                  <div className="inner-box">
                    <div className="count-box"><span className="count-text"><CounterUp end={counters[2].value} /></span>%</div>
                    <h5 className="count-title">Businesses Using <br/>Our Platform</h5>
                  </div>
                </div>
              </div>
              <div className="col-lg-3 col-md-6">
                <div className="funfact-block anim-fade-move" data-fade-from="left">
                  <div className="inner-box">
                    <div className="count-box"><span className="count-text"><CounterUp end={counters[3].value} /></span>+</div>
                    <h5 className="count-title">Businesses Using <br/>Our Platform</h5>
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

export default TestimonialSection;