import React from "react";
import { Link } from "react-router-dom";
import blog1 from "../../assets/images/resource/blog1-2.jpg";
import blog2 from "../../assets/images/resource/blog1-1.jpg";
import blog3 from "../../assets/images/resource/blog1-3.jpg";

const BlogSection = () => {
  return (
    <section className="blog-section">
      <div className="auto-container">
        <div className="sec-title text-center black mb-50">
          <div className="sub-title">Our Blog</div>
          <h2 className="title">
            Check out latest news <br /> update & articles
          </h2>
        </div>
        <div className="row">
          <div className="blog-block col-xl-4 col-lg-6 col-md-6">
            <div className="inner-block">
              <div className="image">
                <Link to="/news-details">
                  <img src={blog1} alt="Blog 1" />
                  <img src={blog1} alt="Blog hover 1" />
                </Link>
                <div className="post-meta">03</div>
              </div>
              <div className="content-box">
                <div className="inner-box">
                  <h4 className="title">
                    <Link to="/news-details">
                      10 Proven Tips to Keep Your Home Spotless Year-Round
                    </Link>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a
                  </div>
                  <div className="bottom-box">
                    <Link
                      className="read-more-btn theme-btn"
                      to="/news-details">
                      Read More{" "}
                      <i className="icon fa-regular fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="blog-block col-xl-4 col-lg-6 col-md-6">
            <div className="inner-block">
              <div className="image">
                <Link to="/news-details">
                  <img src={blog2} alt="Blog 2" />
                  <img src={blog2} alt="Blog hover 2" />
                </Link>
                <div className="post-meta">08</div>
              </div>
              <div className="content-box">
                <div className="inner-box">
                  <h4 className="title">
                    <Link to="/news-details">
                      The Hidden Benefits of a Clean Workspace
                    </Link>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a
                  </div>
                  <div className="bottom-box">
                    <Link
                      className="read-more-btn theme-btn"
                      to="/news-details">
                      Read More{" "}
                      <i className="icon fa-regular fa-arrow-right"></i>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="blog-block col-xl-4 col-lg-6 col-md-6">
            <div className="inner-block">
              <div className="image">
                <Link to="/news-details">
                  <img src={blog3} alt="Blog 3" />
                  <img src={blog3} alt="Blog hover 3" />
                </Link>
                <div className="post-meta">05</div>
              </div>
              <div className="content-box">
                <div className="inner-box">
                  <h4 className="title">
                    <Link to="/news-details">
                      The Ultimate Guide to Deep Cleaning Your Home
                    </Link>
                  </h4>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a
                  </div>
                  <div className="bottom-box">
                    <Link
                      className="read-more-btn theme-btn"
                      to="/news-details">
                      Read More{" "}
                      <i className="icon fa-regular fa-arrow-right"></i>
                    </Link>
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

export default BlogSection;