import React from "react";
import PriceFilter2 from "../../lib/PriceFilter2";
import contactBg from "../../assets/images/background/contact-bg1.png";
import offerImg1 from "../../assets/images/resource/offer1.jpg";
import offerImg2 from "../../assets/images/resource/offer2.png";
import offerIcon from "../../assets/images/icons/offer1.svg";

const ContactSection = () => {
  return (
    <section className="contact-section">
      <div className="inner-container">
        <div className="bg-shape bg">
          <img src={contactBg} alt="Contact background" />
        </div>
        <div className="auto-container">
          <div className="outer-box">
            <div className="row">
              <div className="col-xl-5">
                <div className="offer-column">
                  <div className="offer-box">
                    <div className="inner-box">
                      <div className="image">
                        <img src={offerImg1} alt="Weekly offer" />
                      </div>
                      <div className="content">
                        <div className="icon">
                          <img src={offerIcon} alt="Offer icon" />
                        </div>
                        <h5 className="sub-title">Weekly Service</h5>
                        <h3 className="title">50% Off!</h3>
                      </div>
                    </div>
                  </div>
                  <div className="offer-box2">
                    <div className="inner-box">
                      <div className="image">
                        <img src={offerImg2} alt="Cleaning offer" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-column col-xl-7">
                <div className="inner-column">
                  <div className="contact-form">
                    <div className="sec-title">
                      <div className="sub-title">Get Estimate</div>
                      <h2 className="title">Get Your Quick Estimate</h2>
                      <div className="text">
                        Get an instant price estimate for your cleaning service
                        in just a few steps.
                      </div>
                    </div>
                    <form id="contact-form">
                      <div className="row">
                        <div className="form-group col-lg-12">
                          <div className="frm-field">
                            <h6>Type of Cleaning</h6>
                            <select className="nice-select">
                              <option>Residential Cleaning</option>
                              <option>Commercial Cleaning</option>
                              <option>Office Cleaning</option>
                              <option>Window Cleaning</option>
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

                        {/* Range Slider */}
                        <div className="form-group col-lg-12">
                          <div className="range-slider2 clearfix">
                            <h6>Property Size</h6>
                            <PriceFilter2 />
                          </div>
                        </div>

                        {/* Submit */}
                        <div className="form-group col-lg-12 mb-0">
                          <div className="bottom-box">
                            <button
                              className="btn-style-three theme-btn"
                              type="submit"
                            >
                              <span className="btn-main">
                                Get Free Estimate
                              </span>
                              <span className="btn-arrow-right">
                                <i className="fa-light fa-arrow-right"></i>
                              </span>
                            </button>

                            <div className="price-box">
                              <h3 className="price">$250.00</h3>
                              <h5 className="price-title">
                                Estimated Price:
                              </h5>
                            </div>
                          </div>
                        </div>
                      </div>
                    </form>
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

export default ContactSection;