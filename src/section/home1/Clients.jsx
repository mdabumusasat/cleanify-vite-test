import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import c21 from "../../assets/images/resource/client2-1.png";
import c22 from "../../assets/images/resource/client2-2.png";
import c23 from "../../assets/images/resource/client2-3.png";
import c24 from "../../assets/images/resource/client2-4.png";
import c25 from "../../assets/images/resource/client2-5.png";
import c26 from "../../assets/images/resource/client2-6.png";
import c11 from "../../assets/images/resource/client1-1.png";
import c12 from "../../assets/images/resource/client1-2.png";
import c13 from "../../assets/images/resource/client1-3.png";
import c14 from "../../assets/images/resource/client1-4.png";
import c15 from "../../assets/images/resource/client1-5.png";
import c16 from "../../assets/images/resource/client1-6.png";

const clients = [
  { img1: c23, img2: c11 },
  { img1: c26, img2: c12 },
  { img1: c21, img2: c13 },
  { img1: c22, img2: c14 },
  { img1: c24, img2: c15 },
  { img1: c25, img2: c16 },
  { img1: c21, img2: c13 },
];

const ClientsSection = () => {
  return (
    <section className="clients-section">
      <div className="outer-box">
        <Swiper
          className="clients-swiper"
          modules={[Autoplay]}
          loop
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          spaceBetween={30}
          breakpoints={{
            0: { slidesPerView: 2 },
            576: { slidesPerView: 3 },
            768: { slidesPerView: 4 },
            1200: { slidesPerView: 5 },
            1300: { slidesPerView: 6 },
          }}
        >
          {clients.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="client-block">
                <div className="inner-box">
                  <div className="image-box">
                    <figure className="image">
                      <img src={item.img1} alt="Client Logo" />
                      <img src={item.img2} alt="Client Logo Hover" />
                    </figure>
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

export default ClientsSection;