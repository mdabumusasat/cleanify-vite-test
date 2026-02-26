import React from "react";
import { Link } from "react-router-dom";
import NavLinks from '../NavLinks';
import MobileMenu from '../MobileMenu';
import MainLogo from '../../assets/images/logo.png';
import TelephoneLogo from '../../assets/images/icons/telephone1.png';
import StickyLogo from '../../assets/images/logo.png';
import MobileLogo from '../../assets/images/logo.png';

const Header2 = ({ handleOpen, handleRemove, searchToggle, handleToggle, scroll }) => {
    return (
        <>
          <header className={`main-header header-style-two ${scroll ? "fixed-header" : ""} ${searchToggle ? "moblie-search-active" : ""}`}>
            <div className="outer-box">
              <div className="header-lower anim-fade-move" data-delay="0.25">
                <div className="inner-container">
                  <div className="main-box">
                    <div className="logo-box">
                      <div className="logo">
                        <Link to="#"><img src={MainLogo} alt="Logo" /></Link>
                      </div>
                    </div>

                    {/* <!--Nav Box--> */}
                    <div className="nav-outer">
                      <nav className="nav main-menu">
                        <NavLinks/>
                      </nav>
                    </div>
                  </div>
                  <div className="right-box">
                    <Link to="#" className="header-phone_box">
                      <span className="icon"><img src={TelephoneLogo} alt="Image"/></span>
                      <span className="info">
                        <span className="text">Call to Anytime</span>
                        <span className="number">+8801750050088</span>
                      </span>
                    </Link>
                    <Link className="theme-btn btn-style-header" to="/page-contact">
                      <span className="btn-title">Request Service </span>
                    </Link>
                    <div className="mobile-nav-toggler" onClick={handleOpen}><span className="icon lnr-icon-bars"></span></div>
                  </div>
                </div>
              </div>
            </div>

            {/* <!-- Mobile Menu  --> */}
            <div className="mobile-menu">
              <div className="menu-backdrop" onClick={handleRemove} />
              <nav className="menu-box">
                <div className="upper-box">
                  <div className="nav-logo">
                    <Link to="#"><img src={MobileLogo} alt="Image" /></Link>
                  </div>
                  <div className="close-btn" onClick={handleRemove}><i className="icon fa fa-times"></i></div>
                </div>
                <ul className="navigation clearfix">
                  <MobileMenu/>
                </ul>
                <ul className="contact-list-one">
                  <li>
                    <i className="icon lnr-icon-envelope1"></i>
                    <span className="title">Send Email</span>
                    <div className="text"><Link to="#">alma.lawson@example.com</Link></div>
                  </li>
                </ul>
                <ul className="social-links">
                  <li>
                    <Link to="#"><i className="icon fab fa-twitter"></i></Link>
                  </li>
                  <li>
                    <Link to="#"><i className="icon fab fa-facebook-f"></i></Link>
                  </li>
                  <li>
                    <Link to="#"><i className="icon fab fa-pinterest-p"></i></Link>
                  </li>
                  <li>
                    <Link to="#"><i className="icon fab fa-vimeo-v"></i></Link>
                  </li>
                </ul>
              </nav>
            </div>
            {/* <!-- End Mobile Menu --> */}

            {/* <!-- Header Search --> */}
            <div className="search-popup">
              <span className="search-back-drop" onClick={handleToggle}/>
              <button className="close-search" onClick={handleToggle}><span className="fa fa-times"></span></button>
              <div className="search-inner">
                <form method="post" action="#">
                  <div className="form-group">
                    <input type="search" name="search-field" placeholder="Search..." />
                    <button type="submit"><i className="fa fa-search"></i></button>
                  </div>
                </form>
              </div>
            </div>
            {/* <!-- End Header Search --> */}

            {/* <!-- Sticky Header  --> */}
            <div className={`sticky-header ${scroll ? "fixed-header animated slideInDown" : ""}`}>
              <div className="auto-container">
                <div className="inner-container">
                  <div className="logo">
                    <Link to="#"><img src={StickyLogo} alt="Image" /></Link>
                  </div>
                  <div className="nav-outer">
                    <nav className="main-menu">
                      <div className="navbar-collapse show collapse clearfix">
                        <ul className="navigation clearfix">
                          <NavLinks/>
                        </ul>
                      </div>
                    </nav>
                    {/* <!-- Main Menu End--> */}

                    {/* <!--Mobile Navigation Toggler--> */}
                    <div className="mobile-nav-toggler" onClick={handleOpen}><span className="icon lnr-icon-bars"></span></div>
                  </div>
                </div>
              </div>
            </div>
            {/* <!-- End Sticky Menu --> */}
          </header> 
        </>
    );
};

export default Header2;