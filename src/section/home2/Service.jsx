import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import service1Img from "../../assets/images/resource/service2-1.jpg";
import service2Img from "../../assets/images/resource/service2-2.jpg";
import service3Img from "../../assets/images/resource/service2-3.jpg";
import listIconImg from "../../assets/images/icons/cleaner2.svg";

const services = [
  {
    id: 1,
    title: "Home Cleaning",
    image: service1Img,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    listItems: ["Affordable Pricing", "100% Satisfaction Guarantee", "Advanced Cleaning Equipment"],
  },
  {
    id: 2,
    title: "Office Cleaning",
    image: service2Img,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    listItems: ["Affordable Pricing", "100% Satisfaction Guarantee", "Advanced Cleaning Equipment"],
  },
  {
    id: 3,
    title: "Home Cleaning",
    image: service3Img,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    listItems: ["Affordable Pricing", "100% Satisfaction Guarantee", "Advanced Cleaning Equipment"],
  },
    {
    id: 4,
    title: "Home Cleaning",
    image: service1Img,
    text: "It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.",
    listItems: ["Affordable Pricing", "100% Satisfaction Guarantee", "Advanced Cleaning Equipment"],
  },
];

const ServiceSection2 = () => {
  return (
    <section className="service-section-layout2">
        <div className="auto-container">
            <div className="sec-title black">
                <div className="row align-items-end">
                    <div className="col-xl-6">
                        <div className="sub-title">Service Area</div>
                        <h2 className="title">What We are Offering to Our Potential Client</h2>
                    </div>
                    <div className="col-xl-6">
                        <div className="text">
                            It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a moreIt is a reader will be distracted by the readable
                        </div>
                    </div>
                </div>
            </div>
            <Swiper
                modules={[Navigation, Pagination, Autoplay]}
                spaceBetween={30}
                slidesPerView={3}
                autoplay={{ delay: 3000 }}
                loop
                breakpoints={{
                    0: { slidesPerView: 1 },
                    768: { slidesPerView: 2 },
                    1024: { slidesPerView: 2 },
                    1200: { slidesPerView: 3 },
                }} className="swiper-outer">
                {services.map((service, index) => (
                    <SwiperSlide key={service.id}>
                        <div className="service-block-layout2">
                            <div className="inner-block">
                                <div className="hover-color"></div>
                                <div className="image-box">
                                    <div className="image">
                                    <Link to="/page-service-details">
                                        <img src={service.image} alt={service.title} />
                                    </Link>
                                    </div>
                                </div>
                                <div className="content-box">
                                    <h4 className="title">
                                    <Link to="/page-service-details">{service.title}</Link>
                                    </h4>
                                    <div className="text">{service.text}</div>
                                    <div className="list-box">
                                        <h5 className="list-title">
                                            <img src={listIconImg} alt="Icon" /> What Include
                                        </h5>
                                        <ul className="list-style-one">
                                            {service.listItems.map((item, idx) => (
                                            <li key={idx}>
                                                <i className="icon fa-solid fa-circle-check"></i> {item}
                                            </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <Link to="/page-service-details" className="theme-btn btn-style-two">
                                        View Details
                                    </Link>
                                </div>
                                <div className="number">{String(index + 1).padStart(2, "0")}</div>
                            </div>
                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    </section>
  );
};

export default ServiceSection2;