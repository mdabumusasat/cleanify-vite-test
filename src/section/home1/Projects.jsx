import React from "react";
import { Link } from "react-router-dom";
import projectImg1 from "../../assets/images/resource/projects1-1.jpg";
import projectImg2 from "../../assets/images/resource/projects1-2.jpg";
import projectImg3 from "../../assets/images/resource/projects1-3.jpg";

const ProjectsSection = () => {
  return (
    <section className="projects-section">
      <div className="auto-container">
        <div className="sec-title text-center black mb-50">
          <div className="sub-title">Featured Project</div>
          <h2 className="title">
            Selected Case Studies That <br />
            Reflect Our Expertise
          </h2>
        </div>
        <div className="des-portfolio-wrap">
          <div className="projects-block des-portfolio-panel">
            <div className="inner-block">
              <div className="image">
                <Link to="/page-service-details">
                  <img src={projectImg1} alt="Apartment Move-Out Clean" />
                </Link>
              </div>
              <div className="content-box">
                <div className="inner-box">
                  <div className="sub-title">
                    <div className="text">Apartment</div>
                    <div className="text">Clean</div>
                  </div>
                  <h3 className="title">
                    <Link to="/page-service-details">
                      Apartment Move-Out Clean
                    </Link>
                  </h3>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <div className="button-box">
                    <Link
                      to="/page-service-details"
                      className="theme-btn btn-style-two">
                      View Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="projects-block des-portfolio-panel">
            <div className="inner-block">
              <div className="image">
                <Link to="/page-service-details">
                  <img src={projectImg2} alt="Office Pantry Cleaning" />
                </Link>
              </div>
              <div className="content-box">
                <div className="inner-box">
                  <div className="sub-title">
                    <div className="text">Apartment</div>
                    <div className="text">Clean</div>
                  </div>
                  <h3 className="title">
                    <Link to="/page-service-details">
                      Office Pantry Cleaning
                    </Link>
                  </h3>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <div className="button-box">
                    <Link
                      to="/page-service-details"
                      className="theme-btn btn-style-two">
                      View Project
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="projects-block des-portfolio-panel">
            <div className="inner-block">
              <div className="image">
                <Link to="/page-service-details">
                  <img src={projectImg3} alt="Mall Floor Polishing" />
                </Link>
              </div>
              <div className="content-box">
                <div className="inner-box">
                  <div className="sub-title">
                    <div className="text">Apartment</div>
                    <div className="text">Clean</div>
                  </div>
                  <h3 className="title">
                    <Link to="/page-service-details">
                      Mall Floor Polishing
                    </Link>
                  </h3>
                  <div className="text">
                    It is a long established fact that a reader will be
                    distracted by the readable content of a page when looking
                    at its layout.
                  </div>
                  <div className="button-box">
                    <Link
                      to="/page-service-details"
                      className="theme-btn btn-style-two">
                      View Project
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

export default ProjectsSection;