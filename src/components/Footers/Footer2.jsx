import React from "react";
import { Link } from "react-router-dom";
import leafImg from "../../assets/images/icons/leaf1.png";
import logoImg from "../../assets/images/logo2.png";
import footerImg from "../../assets/images/resource/footer2-1.jpg";

const FooterTwo = () => {
  return (
    <footer className="main-footer footer-style-two">
      <div className="widgets-section">
        <div className="shape-1">
          <img src={leafImg} alt="Leaf Shape" />
        </div>
        <div className="auto-container">
          <div className="row align-items-end">
            <div className="footer-column col-lg-5">
              <div className="footer-widget widget-contact">
                <div className="logo">
                  <Link to="/">
                    <img src={logoImg} alt="Logo" />
                  </Link>
                </div>
                <div className="image">
                  <img src={footerImg} alt="Footer Image" />
                </div>
                <div className="contact-info">
                  <div className="text">
                    It is a long established fact that a reader will be distracted
                    by the readable content of a page when looking at its layout.
                  </div>
                  <ul className="social-icon-list2">
                    <li>
                      <Link to="#"><i className="fa-brands fa-facebook"></i></Link>
                    </li>
                    <li>
                      <Link to="#"><i className="fa-brands fa-twitter"></i></Link>
                    </li>
                    <li>
                      <Link to="#"><i className="fa-brands fa-pinterest"></i></Link>
                    </li>
                    <li>
                      <Link to="#"><i className="fa-brands fa-youtube"></i></Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div className="footer-column col-xl-7">
              <div className="footer-outer">
                <div className="subscribe-widget">
                  <h3 className="title">
                    Subscribe to <br />Our Newsletter
                  </h3>
                  <div className="subscribe-form">
                    <form>
                      <div className="form-group">
                        <input
                          type="email"
                          placeholder="Enter email"
                          required/>
                        <button
                          type="submit"
                          className="theme-btn btn-style-two">
                          Subscribe
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
                <div className="row">
                  <div className="footer-column col-md-4 col-sm-6">
                    <div className="footer-widget links-widget">
                      <h5 className="widget-title">Company</h5>
                      <ul className="user-links">
                        <li><Link to="/page-about">About</Link></li>
                        <li><Link to="/">Our Mission</Link></li>
                        <li><Link to="/news-grid">Our Blogs</Link></li>
                        <li><Link to="/">Help Center</Link></li>
                        <li><Link to="/page-contact">Contact Us</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="footer-column col-md-4 col-sm-6">
                    <div className="footer-widget links-widget">
                      <h5 className="widget-title">Service</h5>
                      <ul className="user-links">
                        <li><Link to="/">Home Cleaning</Link></li>
                        <li><Link to="/">Office Cleaning</Link></li>
                        <li><Link to="/">Carpet & Upholstery</Link></li>
                        <li><Link to="/">Post-Construction</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="footer-column col-md-4 col-sm-6">
                    <div className="footer-widget links-widget mb-50">
                      <h5 className="widget-title">Address</h5>
                      <ul className="user-links">
                        <li>1901 Thornridge Cir. Shiloh Hawaii 81063</li>
                      </ul>
                    </div>
                    <div className="footer-widget links-widget">
                      <h5 className="widget-title mb-20">Phone</h5>
                      <ul className="user-links">
                        <li className="mb-2">
                          <Link to="#">+629 555-0129</Link>
                        </li>
                        <li>
                          <Link to="#">demo@example.com</Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
                <div className="footer-bottom">
                  <div className="inner-container">
                    <p className="copyright-text">
                      © Copyright 2026 by Company.com
                    </p>
                    <ul className="policy-link">
                      <li><Link to="/">Terms & Condition</Link></li>
                      <li><Link to="/">Privacy Policy</Link></li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterTwo;