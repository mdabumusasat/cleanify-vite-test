import React from "react";
import { Link } from "react-router-dom";
import blogImg1 from "../../assets/images/resource/blog2-1.jpg";
import blogImg2 from "../../assets/images/resource/blog2-2.jpg";

const blogs = [
  {
    id: 1,
    image: blogImg1,
    date: "03",
    title: "10 Proven Tips to Keep Your Home Spotless Year-Round",
    text:
      "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
  {
    id: 2,
    image: blogImg2,
    date: "08",
    title: "The Ultimate Guide to Deep Cleaning Your Home",
    text:
      "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
];

const BlogSectionLayout2 = () => {
  return (
    <section className="blog-section-layout2">
      <div className="outer-box">
        <div className="sec-title text-center black mb-50">
          <div className="sub-title">Our Blog</div>
          <h2 className="title">
            Check out latest news <br /> update & articles
          </h2>
        </div>
        <div className="row">
          {blogs.map((blog) => (
            <div className="blog-block-layout2 col-xl-6" key={blog.id}>
              <div className="inner-block">
                <div className="image">
                  <Link to={blog.link}>
                    <img src={blog.image} alt={blog.title} />
                    <img src={blog.image} alt={blog.title} />
                  </Link>
                  <div className="post-meta">{blog.date}</div>
                </div>
                <div className="content-box">
                  <div className="inner-box">
                    <h4 className="title">
                      <Link to={blog.link}>{blog.title}</Link>
                    </h4>
                    <div className="text">{blog.text}</div>
                    <div className="bottom-box">
                        <Link
                            className="read-more-btn theme-btn"
                            to={blog.link}>
                            Read More{" "}
                            <i className="icon fa-regular fa-arrow-right"></i>
                        </Link>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSectionLayout2;