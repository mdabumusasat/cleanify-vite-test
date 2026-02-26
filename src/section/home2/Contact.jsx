import React from "react";
import PriceFilter3 from "../../lib/PriceFilter3";
import ContactImage1 from "../../assets/images/background/contact-bg2.jpg";
import ContactImage2 from "../../assets/images/resource/contact2-1.jpg";

const ContactSectionLayout2 = () => {
  return (
    <section className="contact-section-layout2">
      <div className="inner-container">
        <div className="bg-image bg">
          <img src={ContactImage1} alt="Background" />
        </div>
        <div className="outer-box">
          <div className="image-box">
            <div className="image">
              <img src={ContactImage2} alt="Client Testimonial" />
            </div>
            <div className="title-box">
              <h3 className="title">
                “They made my home sparkle! Highly professional and fast service”
              </h3>
              <h5 className="sub-title">Stiven Dowson</h5>
            </div>
          </div>
          <div className="contact-form">
            <div className="sec-title black">
              <div className="sub-title">Get Estimate</div>
              <h2 className="title">Get Your Quick Estimate</h2>
              <div className="text">
                Get an instant price estimate for your cleaning service in just a few steps.
              </div>
            </div>
            <form method="post" action="#" id="contact-form">
              <div className="row">
                <div className="form-group col-lg-12">
                  <div className="frm-field">
                    <h6>Type of Cleaning</h6>
                     <select className="nice-select">
                      <option>Residential Cleaning</option>
                      <option>Commercial Cleaning</option>
                      <option>Deep Cleaning</option>
                      <option>Post-Construction Cleaning</option>
                    </select>
                  </div>
                </div>
                <div className="form-group col-lg-12">
                  <div className="frm-field">
                    <h6>Include Cleaning Supplies?</h6>
                    <select className="nice-select">
                      <option>Yes</option>
                      <option>No</option>
                    </select>
                  </div>
                </div>
                <div className="form-group col-lg-12">
                  <div className="range-slider2 clearfix">
                    <h6>Property Size</h6>
                    <PriceFilter3/>
                  </div>
                </div>
                <div className="form-group col-lg-12 mb-0">
                  <div className="bottom-box">
                    <button className="btn-style-three theme-btn" type="submit" name="submit-form">
                      <span className="btn-main">Get Free Estimate</span>
                      <span className="btn-arrow-right">
                        <i className="fa-light fa-arrow-right"></i>
                      </span>
                    </button>
                    <div className="price-box">
                      <h3 className="price">$250.00</h3>
                      <h5 className="price-title">Estimated Price:</h5>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSectionLayout2;