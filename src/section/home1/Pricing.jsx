import React from "react";
import { Link } from "react-router-dom";

const PricingSection = () => {
  return (
    <section className="pricing-section">
      <div className="auto-container">
        {/* Section Title */}
        <div className="sec-title text-center black mb-50">
          <div className="sub-title">Our Pricing Plan</div>
          <h2 className="title">
            Select a Plan According to <br /> Your Requirements
          </h2>
        </div>

        <div className="row">
          {/* Pricing Block 1 */}
          <div className="price-block col-xl-4 col-lg-6 col-md-6">
            <div className="inner-block">
              <div className="pricing-header">
                <div className="title-outer">
                  <div className="title-box">
                    <h6 className="sub-title">Basic Package</h6>
                    <h3 className="title">Fresh Start</h3>
                  </div>
                  <div className="offer">Save 35%</div>
                </div>
                <div className="price">$50</div>
                <div className="price-text">
                  Per visit (up to 2 bed / 1 bath)
                </div>
              </div>

              <div className="pricing-bottom">
                <div className="features">
                  <ul>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Deep Cleaning Included</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Eco-Friendly Products</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Professional Equipment</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Fast & Reliable Service</span>
                    </li>
                    <li className="disabled">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Satisfaction Guaranteed</span>
                    </li>
                    <li className="disabled mb-0">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Free Support</span>
                    </li>
                  </ul>
                </div>

                <Link to="/page-pricing" className="theme-btn btn-style-two">
                  Select Plan
                </Link>
              </div>
            </div>
          </div>

          {/* Pricing Block 2 (Active) */}
          <div className="price-block col-xl-4 col-lg-6 col-md-6">
            <div className="inner-block active">
              <div className="pricing-header">
                <div className="title-outer">
                  <div className="title-box">
                    <h6 className="sub-title">Standard Package</h6>
                    <h3 className="title">Comfort Clean</h3>
                  </div>
                  <div className="offer">Save 50%</div>
                </div>
                <div className="price">$120</div>
                <div className="price-text">
                  Per visit (up to 3 bed / 2 bath)
                </div>
              </div>

              <div className="pricing-bottom">
                <div className="features">
                  <ul>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Deep Cleaning Included</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Eco-Friendly Products</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Professional Equipment</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Fast & Reliable Service</span>
                    </li>
                    <li className="disabled">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Satisfaction Guaranteed</span>
                    </li>
                    <li className="disabled mb-0">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Free Support</span>
                    </li>
                  </ul>
                </div>

                <Link to="/page-pricing" className="theme-btn btn-style-two">
                  Select Plan
                </Link>
              </div>
            </div>
          </div>

          {/* Pricing Block 3 */}
          <div className="price-block col-xl-4 col-lg-6 col-md-6">
            <div className="inner-block">
              <div className="pricing-header">
                <div className="title-outer">
                  <div className="title-box">
                    <h6 className="sub-title">Standard Package</h6>
                    <h3 className="title">Deep Refresh</h3>
                  </div>
                  <div className="offer">Save 50%</div>
                </div>
                <div className="price">$170</div>
                <div className="price-text">
                  Per visit (up to 2 bed / 1 bath)
                </div>
              </div>

              <div className="pricing-bottom">
                <div className="features">
                  <ul>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Deep Cleaning Included</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Eco-Friendly Products</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Professional Equipment</span>
                    </li>
                    <li className="active">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Fast & Reliable Service</span>
                    </li>
                    <li className="disabled">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Satisfaction Guaranteed</span>
                    </li>
                    <li className="disabled mb-0">
                      <i className="icon fa-regular fa-check"></i>
                      <span>Free Support</span>
                    </li>
                  </ul>
                </div>
                <Link to="/page-pricing" className="theme-btn btn-style-two">
                  Select Plan
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;