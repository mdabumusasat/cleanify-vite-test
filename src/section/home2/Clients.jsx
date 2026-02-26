import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import "swiper/css";
import ClientsImg1 from "../../assets/images/resource/client1-1.png";
import ClientsImg2 from "../../assets/images/resource/client1-2.png";
import ClientsImg3 from "../../assets/images/resource/client1-3.png";
import ClientsImg4 from "../../assets/images/resource/client1-4.png";
import ClientsImg5 from "../../assets/images/resource/client1-5.png";
import ClientsImg6 from "../../assets/images/resource/client1-6.png";
import ClientsImg7 from "../../assets/images/resource/client2-1.png";
import ClientsImg8 from "../../assets/images/resource/client2-2.png";
import ClientsImg9 from "../../assets/images/resource/client2-3.png";
import ClientsImg10 from "../../assets/images/resource/client2-4.png";
import ClientsImg11 from "../../assets/images/resource/client2-5.png";
import ClientsImg12 from "../../assets/images/resource/client2-6.png";

const clients = [
  {
    img1: ClientsImg9,
    img2: ClientsImg1,
  },
  {
    img1: ClientsImg12,
    img2: ClientsImg2,
  },
  {
    img1: ClientsImg7,
    img2: ClientsImg3,
  },
  {
    img1: ClientsImg8,
    img2: ClientsImg4,
  },
  {
    img1: ClientsImg10,
    img2: ClientsImg5,
  },
  {
    img1: ClientsImg11,
    img2: ClientsImg6,
  },
    {
    img1: ClientsImg9,
    img2: ClientsImg1,
  },
  {
    img1: ClientsImg12,
    img2: ClientsImg2,
  },
];

const ClientsSection = () => {
  return (
    <section className="clients-section style-two">
        <div className="outer-box">
            <Swiper
                modules={[Autoplay]}
                loop
                autoplay={{
                    delay: 2500,
                    disableOnInteraction: false,
                }}
                spaceBetween={30}
                slidesPerView={6}
                breakpoints={{
                    0: { slidesPerView: 2 },
                    576: { slidesPerView: 3 },
                    768: { slidesPerView: 4 },
                    1200: { slidesPerView: 5 },
                    1400: { slidesPerView: 6 },
                }}
                className="clients-swiper">
                {clients.map((item, index) => (
                    <SwiperSlide key={index}>
                    <div className="client-block">
                        <div className="inner-box">
                        <div className="image-box">
                            <figure className="image">
                            <img src={item.img1} alt="Client logo" />
                            <img src={item.img2} alt="Client logo hover" />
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