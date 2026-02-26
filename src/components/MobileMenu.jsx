import React, { useState } from "react";
import { Link } from "react-router-dom";

const MobileMenu = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [activeSubDropdown, setActiveSubDropdown] = useState(null);

  const toggleDropdown = (key) => {
    setActiveDropdown((prev) => (prev === key ? null : key));
    setActiveSubDropdown(null);
  };

  const toggleSubDropdown = (key) => {
    setActiveSubDropdown((prev) => (prev === key ? null : key));
  };

  return (
    <ul className="navigation">
      <li className="dropdown">
        <span>Home</span>
        <button className="dropdown-btn" onClick={() => toggleDropdown("home")}>
          <i className="fa fa-angle-down" />
        </button>
        {activeDropdown === "home" && (
          <ul className="sub-menu">
            <li><Link to="/">Home 01</Link></li>
            <li><Link to="/index-2">Home 02</Link></li>
          </ul>
        )}
      </li>
      <li className="dropdown">
        <span>Pages</span>
        <button className="dropdown-btn" onClick={() => toggleDropdown("pages")}>
          <i className="fa fa-angle-down" />
        </button>
        {activeDropdown === "pages" && (
          <ul className="sub-menu">
            <li><Link to="/page-about">About</Link></li>
            <li><Link to="/page-faq">Faq</Link></li>
            <li><Link to="/page-pricing">Pricing</Link></li>
            <li className="dropdown">
              <span>Team</span>
              <button
                className="dropdown-btn"
                onClick={() => toggleSubDropdown("team")}>
                <i className="fa fa-angle-down" />
              </button>
              {activeSubDropdown === "team" && (
                <ul className="sub-menu">
                  <li><Link to="/page-team">Team List</Link></li>
                  <li><Link to="/page-team-details">Team Details</Link></li>
                </ul>
              )}
            </li>
            <li className="dropdown">
              <span>Shop</span>
              <button
                className="dropdown-btn"
                onClick={() => toggleSubDropdown("shop")}>
                <i className="fa fa-angle-down" />
              </button>
              {activeSubDropdown === "shop" && (
                <ul className="sub-menu">
                  <li><Link to="/shop-products">Products</Link></li>
                  <li><Link to="/shop-products-sidebar">Products with Sidebar</Link></li>
                  <li><Link to="/shop-product-details">Product Details</Link></li>
                  <li><Link to="/shop-cart">Cart</Link></li>
                  <li><Link to="/shop-checkout">Checkout</Link></li>
                </ul>
              )}
            </li>
            <li><Link to="/page-testimonial">Testimonials</Link></li>
            <li><Link to="/page-404">404</Link></li>
          </ul>
        )}
      </li>
      <li className="dropdown">
        <span>Services</span>
        <button className="dropdown-btn" onClick={() => toggleDropdown("services")}>
          <i className="fa fa-angle-down" />
        </button>
        {activeDropdown === "services" && (
          <ul className="sub-menu">
            <li><Link to="/page-services">Services List</Link></li>
            <li><Link to="/page-service-details">Services Details</Link></li>
          </ul>
        )}
      </li>
      <li className="dropdown">
        <span>Projects</span>
        <button className="dropdown-btn" onClick={() => toggleDropdown("projects")}>
          <i className="fa fa-angle-down" />
        </button>
        {activeDropdown === "projects" && (
          <ul className="sub-menu">
            <li><Link to="/page-projects">Our Projects</Link></li>
            <li><Link to="/page-project-details">Project Details</Link></li>
          </ul>
        )}
      </li>
      <li className="dropdown">
        <span>News</span>
        <button className="dropdown-btn" onClick={() => toggleDropdown("news")}>
          <i className="fa fa-angle-down" />
        </button>
        {activeDropdown === "news" && (
          <ul className="sub-menu">
            <li><Link to="/news-grid">Blog</Link></li>
            <li><Link to="/news-details">Blog Details</Link></li>
          </ul>
        )}
      </li>
      <li><Link to="/page-contact">Contact</Link></li>
    </ul>
  );
};

export default MobileMenu;