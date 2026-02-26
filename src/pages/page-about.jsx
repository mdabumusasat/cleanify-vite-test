import React from "react";
import Layout from '../layouts/Layout';
import PageTitle from "../section/PageTitle";
import About from "../section/home1/About";
import Marquee from "../section/home1/Marquee";
import ChooseUs from "../section/home2/ChooseUs";
import Testimonial from "../section/home1/Testimonial";

function AboutUs() {

    return (
        <>

        <div className="page-wrapper">
            <Layout HeaderStyle="three" FooterStyle="three">
                <PageTitle pageName="About Us" />
                <About />
                <Marquee className="pt-0" />
                <ChooseUs />
                <Testimonial className="mb-100" />
            </Layout>
        </div>

        </>
    )
}
export default AboutUs