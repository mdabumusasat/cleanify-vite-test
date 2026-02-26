import React from "react";
import { Link } from "react-router-dom";
import bubble4 from "../../assets/images/icons/bubble4.png";
import logo from "../../assets/images/logo2.png";

const Footer = () => {
  return (
    <footer className="main-footer footer-style-one">
      <div className="shape-one bounce-x">
        <img src={bubble4} alt="Bubble Shape" />
      </div>
      <div className="marquee-section">
        <div className="marquee">
          {[1, 2].map((_, index) => (
            <div className="marquee-group" key={index}>
              <div className="text">Making Every Corner Shine</div>
              <div className="text">Your Space, Our Care</div>
              <div className="text">Experience the Clean Difference</div>
              <div className="text">Professional Cleaning You Can Trust!</div>
              <div className="text">Making Every Corner Shine</div>
            </div>
          ))}
        </div>
      </div>
      <div className="widgets-section">
        <div className="auto-container">
          <div className="row">
            <div className="footer-column col-lg-3">
              <div className="footer-widget widget-contact">
                <div className="logo">
                  <Link to="/">
                    <img src={logo} alt="Company Logo" />
                  </Link>
                </div>
                <ul className="contact-info">
                  <li>
                    <Link to="#">
                      <i className="fa-solid fa-phone"></i>
                      <span> +629 555-0129</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fa-solid fa-envelope"></i>
                      <span> demo@example.com</span>
                    </Link>
                  </li>
                  <li>
                    <Link to="#">
                      <i className="fa-solid fa-location-dot"></i>
                      <span> 1901 Thornridge Cir. Shiloh, Hawaii 81063</span>
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="footer-column col-lg-9">
              <div className="footer-outer">
                <div className="footer-link-btn">
                  <Link to="/">
                    Book A Free Consultation <i className="fa-solid fa-arrow-right"></i>
                  </Link>
                </div>
                <div className="row">
                  <div className="footer-column col-xl-3 col-md-3 col-sm-6 offset-xl-1">
                    <div className="footer-widget links-widget">
                      <h5 className="widget-title">Company</h5>
                      <ul className="user-links">
                        <li><Link to="/page-about">About</Link></li>
                        <li><Link to="/">Our Mission</Link></li>
                        <li><Link to="/">Our Blogs</Link></li>
                        <li><Link to="/">Help Center</Link></li>
                        <li><Link to="/page-contact">Contact Us</Link></li>
                      </ul>
                    </div>
                  </div>
                  <div className="footer-column col-xl-4 col-md-4 col-sm-6">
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
                  <div className="footer-column col-xl-4 col-lg-5 col-md-5">
                    <div className="footer-widget date-widget">
                      <h5 className="widget-title">Working Ours</h5>
                      <div className="widget-date">
                        <ul className="">
                          <li><span className="day">Mon - Fri: </span><span className="date">9.00 am - 8.00pm</span></li>
                          <li><span className="day">Saturday: </span><span className="date">10.00 am - 8.00pm</span></li>
                          <li><span className="day">Sunday: </span><span className="date">9.00 am - 3.00pm</span></li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="auto-container">
          <div className="inner-container">
            <p className="copyright-text">
              © Copyright 2026 by Company.com
            </p>
            <ul className="social-icon-list">
              <li><Link to="/"><i className="fa-brands fa-twitter"></i> Twitter</Link></li>
              <li><Link to="/"><i className="fa-brands fa-facebook"></i> Facebook</Link></li>
              <li><Link to="/"><i className="fa-brands fa-pinterest"></i> Pinterest</Link></li>
              <li><Link to="/"><i className="fa-brands fa-instagram"></i> Instagram</Link></li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;