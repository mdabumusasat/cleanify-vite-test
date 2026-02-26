import React from "react";
import Layout from '../layouts/Layout';
import Banner from "../section/home1/Banner";
import Clients from "../section/home1/Clients";
import About from "../section/home1/About";
import Service from "../section/home1/Service";
import ChooseUs from "../section/home1/ChooseUs";
import Projects from "../section/home1/Projects";
import Work from "../section/home1/Work";
import Marquee from "../section/home1/Marquee";
import Faq from "../section/home1/Faq";
import Testimonial from "../section/home1/Testimonial";
import Video from "../section/home1/Video";
import Pricing from "../section/home1/Pricing";
import Cta from "../section/home1/Cta";
import Contact from "../section/home1/Contact";
import News from "../section/home1/News";
function Home1() {
    return (
        <>
        <div className="page-wrapper">
            <Layout>
                <Banner />
                <Clients />
                <About />
                <Service />
                <ChooseUs />
                <Projects />
                <Work />
                <Marquee />
                <Faq />
                <Testimonial />
                <Video />
                <Pricing />
                <Cta />
                <Contact />
                <News />
            </Layout>
        </div>
        </>
    );
}
export default Home1;