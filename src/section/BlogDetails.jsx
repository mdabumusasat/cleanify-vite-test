import React from "react";
import { Link } from "react-router-dom";
import blogDetailsImg from "../assets/images/resource/news-details.jpg";
import testiAvatar1 from "../assets/images/resource/client-2.jpg";
import testiAvatar2 from "../assets/images/resource/client-3.jpg";
import news1 from "../assets/images/resource/news-1.jpg";
import news2 from "../assets/images/resource/news-2.jpg";
import news3 from "../assets/images/resource/news-3.jpg";

const comments = [
  {
    id: 1,
    name: "Kevin Martin",
    avatar: testiAvatar2,
    message:
      "Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod.",
  },
  {
    id: 2,
    name: "Sarah Albert",
    avatar: testiAvatar1,
    message:
      "Mauris non dignissim purus, ac commodo diam. Donec sit amet lacinia nulla. Aliquam quis purus in justo pulvinar tempor. Aliquam tellus nulla, sollicitudin at euismod.",
  },
];

const latestPosts = [
  {
    id: 1,
    title: "The Future of Smart Homes in Construction",
    image: news1,
  },
  {
    id: 2,
    title: "Tensive quality vectors life through strategies",
    image: news2,
  },
  {
    id: 3,
    title: "How to stay motivated until a project is finished",
    image: news3,
  },
];

const categories = [
  "Architecture Design",
  "Building Construction",
  "Building Renovation",
  "Civil Engineering",
  "Construction",
  "Web Development",
];

const tags = [
  "Consulting",
  "Agency",
  "Business",
  "Digital",
  "Experience",
  "Technology",
];

const recentComments = [
  { id: 1, text: "A wordpress commenter on launch new mobile app" },
  { id: 2, text: "John Doe on template: comments" },
  { id: 3, text: "A wordpress commenter on launch new mobile app" },
  { id: 4, text: "John Doe on template: comments" },
];

const BlogDetails = () => {
  return (
    <section className="blog-details pt-120 pb-120">
      <div className="container">
        <div className="row">
          <div className="col-xl-8 col-lg-7">
            <div className="blog-details__left">
              <div className="blog-details__img">
                <img src={blogDetailsImg} alt="Image" />
                <div className="blog-details__date">
                  <span className="day">28</span>
                  <span className="month">Aug</span>
                </div>
              </div>
              <div className="blog-details__content">
                <ul className="list-unstyled blog-details__meta flex gap-4 mb-4">
                  <li>
                    <Link to="/news-details">
                      <i className="fas fa-user-circle"></i> Admin
                    </Link>
                  </li>
                  <li>
                    <Link to="/news-details">
                      <i className="fas fa-comments"></i> 02 Comments
                    </Link>
                  </li>
                </ul>
                <h3 className="blog-details__title mb-4">
                  Your business absolutely needs a updated daily
                </h3>
                <p className="blog-details__text-2 mb-3">
                  Mauris non dignissim purus, ac commodo diam. Donec sit amet
                  lacinia nulla. Aliquam quis purus in justo pulvinar tempor.
                  Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at
                  nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a
                  rhoncus erat. Vivamus vel eros vitae est aliquet.
                </p>
                <p className="blog-details__text-2 mb-3">
                  Mauris non dignissim purus, ac commodo diam. Donec sit amet
                  lacinia nulla. Aliquam quis purus in justo pulvinar tempor.
                  Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at
                  nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a
                  rhoncus erat. Vivamus vel eros vitae est aliquet.
                </p>
                <p className="blog-details__text-2 mb-3">
                  Mauris non dignissim purus, ac commodo diam. Donec sit amet
                  lacinia nulla. Aliquam quis purus in justo pulvinar tempor.
                  Aliquam tellus nulla, sollicitudin at euismod nec, feugiat at
                  nisi. Quisque vitae odio nec lacus interdum tempus. Phasellus a
                  rhoncus erat. Vivamus vel eros vitae est aliquet.
                </p>
              </div>
              <div className="blog-details__bottom">
                <p className="blog-details__tags">
                  <span>Tags</span>{" "}
                  <Link to="/news-details">Business</Link>{" "}
                  <Link to="/news-details">Agency</Link>
                </p>
                <div className="blog-details__social-list">
                  <Link to="/news-details">
                    <i className="fa fa-x"></i>
                  </Link>
                  <Link to="/news-details">
                    <i className="fab fa-facebook"></i>
                  </Link>
                  <Link to="/news-details">
                    <i className="fab fa-pinterest-p"></i>
                  </Link>
                  <Link to="/news-details">
                    <i className="fab fa-instagram"></i>
                  </Link>
                </div>
              </div>
              <div className="nav-links flex justify-between mt-8">
                <div className="prev">
                  <Link to="/news-details">
                    Bring to the table win-win survival strategies
                  </Link>
                </div>
                <div className="next">
                  <Link to="/news-details">
                    How to lead a healthy & well-balanced life
                  </Link>
                </div>
              </div>
              {/* Comments */}
              <div className="comment-one mt-10">
                <h3 className="comment-one__title mb-4">
                  {comments.length} Comments
                </h3>
                {comments.map((comment) => (
                  <div key={comment.id} className="comment-one__single flex mb-6">
                    <div className="comment-one__image mr-4">
                      <img
                        src={comment.avatar}
                        alt={comment.name}
                        className="rounded-full"
                      />
                    </div>
                    <div className="comment-one__content">
                      <h3>{comment.name}</h3>
                      <p>{comment.message}</p>
                      <Link
                        to="/news-details"
                        className="theme-btn btn-style-one comment-one__btn"
                      >
                        <span className="btn-title">Reply</span>
                      </Link>
                    </div>
                  </div>
                ))}
                {/* Comment Form */}
                <div className="comment-form mt-10">
                  <h3 className="comment-form__title mb-3">Leave a Comment</h3>
                  <form id="contact_form" name="contact_form">
                    <div className="row">
                      <div className="col-sm-6 mb-3">
                        <input
                          name="form_name"
                          className="form-control"
                          type="text"
                          placeholder="Enter Name"
                        />
                      </div>
                      <div className="col-sm-6 mb-3">
                        <input
                          name="form_email"
                          className="form-control"
                          type="email"
                          placeholder="Enter Email"
                        />
                      </div>
                    </div>
                    <div className="mb-3">
                      <textarea
                        name="form_message"
                        className="form-control"
                        rows={5}
                        placeholder="Enter Message"
                      ></textarea>
                    </div>
                    <div className="mb-3 theme-btn-main">
                      <button
                        type="submit"
                        className="theme-btn btn-style-four">
                        <span className="btn-title">Submit Comment</span>
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>
          {/* Right Side Sidebar */}
          <div className="col-xl-4 col-lg-5">
            <div className="sidebar space-y-6">
              <div className="sidebar__single sidebar__search">
                <form action="#" className="sidebar__search-form flex">
                  <input
                    type="search"
                    placeholder="Search here"
                    className="flex-1"
                  />
                  <button type="submit">
                    <i className="lnr-icon-search"></i>
                  </button>
                </form>
              </div>
              <div className="sidebar__single sidebar__post">
                <h3 className="sidebar__title">Latest Posts</h3>
                <ul className="sidebar__post-list list-unstyled">
                  {latestPosts.map((post) => (
                    <li key={post.id} className="flex mb-4">
                      <div className="sidebar__post-image mr-3">
                        <img src={post.image} alt={post.title} />
                      </div>
                      <div className="sidebar__post-content">
                        <h3>
                          <span className="sidebar__post-content-meta">
                            <i className="fas fa-user-circle"></i> Admin
                          </span>{" "}
                          <Link to="/news-details">{post.title}</Link>
                        </h3>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sidebar__single sidebar__category">
                <h3 className="sidebar__title">Categories</h3>
                <ul className="sidebar__category-list list-unstyled">
                  {categories.map((cat, idx) => (
                    <li key={idx}>
                      <Link to="/news-details">{cat}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sidebar__single sidebar__tags">
                <h3 className="sidebar__title">Tags</h3>
                <div className="sidebar__tags-list">
                  {tags.map((tag, idx) => (
                    <Link key={idx} to="/news-details">
                      {tag}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="sidebar__single sidebar__comments">
                <h3 className="sidebar__title">Recent Comments</h3>
                <ul className="sidebar__comments-list list-unstyled">
                  {recentComments.map((c) => (
                    <li key={c.id} className="flex mb-3">
                      <div className="sidebar__comments-icon mr-2">
                        <i className="fas fa-comments"></i>
                      </div>
                      <div className="sidebar__comments-text-box">{c.text}</div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BlogDetails;
