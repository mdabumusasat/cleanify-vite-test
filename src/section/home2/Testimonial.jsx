import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import quoteIcon from "../../assets/images/icons/quote1.svg";
import testi1 from "../../assets/images/resource/testi-1.jpg";

const testimonials = [
  { text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!", name: "Stiven Dowson", designation: "Customer", image: testi1 },
  { text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!", name: "Jane Smith", designation: "Customer", image: testi1 },
  { text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!", name: "Mark Johnson", designation: "Customer", image: testi1 },
  { text: "I’m beyond impressed with their cleaning service! The team arrived right on time, worked efficiently, and left my apartment spotless. I’ve tried other companies before, but none matched their attention to detail. Highly recommended!", name: "Jane Smith", designation: "Customer", image: testi1 },
];

const TestimonialSlider = () => {
  return (
    <section className="testimonial-section-layout2">
      <div className="outer-box">
        <div className="sec-title text-center black mb-50">
          <div className="sub-title">Testimonials</div>
          <h2 className="title">The Best Customers Say <br /> About Our Action</h2>
        </div>

        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={30}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          breakpoints={{
            0: { slidesPerView: 1 },
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}>
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-block-layout2">
                <div className="inner-block">
                  <div className="quote-icon">
                    <img src={quoteIcon} alt="Quote Icon" />
                  </div>
                  <div className="text">{item.text}</div>
                  <div className="author-info">
                    <div className="info-box">
                      <div className="thumb">
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className="info">
                        <h5 className="name">{item.name}</h5>
                        <h6 className="designation">{item.designation}</h6>
                      </div>
                    </div>
                    <div className="review">
                      {[...Array(5)].map((_, starIndex) => (
                        <i key={starIndex} className="fa-sharp fa-solid fa-star"></i>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
};

export default TestimonialSlider;