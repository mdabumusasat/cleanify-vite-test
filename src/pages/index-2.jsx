import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/home2/Banner";
import Service from "../section/home2/Service";
import About from "../section/home2/About";
import Work from "../section/home2/Work";
import Marquee from "../section/home2/Marquee";
import Projects from "../section/home2/Projects";
import ChooseUs from "../section/home2/ChooseUs";
import Contact from "../section/home2/Contact";
import Testimonial from "../section/home2/Testimonial";
import Rating from "../section/home2/Rating";
import Team from "../section/home2/Team";
import Faqs from "../section/home2/Faqs";
import News from "../section/home2/News";
import Clients from "../section/home2/Clients";


function Home2() {
    return (
        <>
        <div className="page-wrapper">
            <Layout HeaderStyle="two" FooterStyle={"two"}>
                <Banner />
                <Service />
                <About />
                <Work />
                <Marquee />
                <Projects />
                <ChooseUs />
                <Contact />
                <Testimonial />
                <Rating />
                <Team />
                <Faqs />
                <News />
                <Clients />
            </Layout>
        </div>
        </>
    );
}
export default Home2