import React from "react";
import { Link } from "react-router-dom";
import NewsImage1 from "../assets/images/resource/blog1-1.jpg";
import NewsImage2 from "../assets/images/resource/blog1-2.jpg";
import NewsImage3 from "../assets/images/resource/blog1-3.jpg";

const blogs = [
  {
    id: 1,
    image: NewsImage2,
    date: "03",
    title: "10 Proven Tips to Keep Your Home Spotless Year-Round",
    text: "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
  {
    id: 2,
    image: NewsImage1,
    date: "08",
    title: "The Hidden Benefits of a Clean Workspace",
    text: "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
  {
    id: 3,
    image: NewsImage3,
    date: "05",
    title: "The Ultimate Guide to Deep Cleaning Your Home",
    text: "It is a long established fact that a reader will be distracted by the readable content of a",
    link: "/news-details",
  },
];

const BlogSection = () => {
  return (
    <section className="blog-section">
      <div className="auto-container">
        <div className="row">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="blog-block col-xl-4 col-lg-6 col-md-6">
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

export default BlogSection;