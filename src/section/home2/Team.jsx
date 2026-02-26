import React from "react";
import { Link } from "react-router-dom";
import team1 from "../../assets/images/resource/team1-2.png";
import team2 from "../../assets/images/resource/team1-3.png";
import team3 from "../../assets/images/resource/team1-1.png";
import team4 from "../../assets/images/resource/team1-4.png";
import shapeTeam from "../../assets/images/icons/shape-team1.png";

const teamMembers = [
  {
    name: "Sophia Miller",
    designation: "Housekeeping",
    image: team1,
  },
  {
    name: "James Carter",
    designation: "Senior Cleaning",
    image: team2,
  },
  {
    name: "Mia Davis",
    designation: "Residential Cleaning",
    image: team3,
  },
  {
    name: "Daniel Brooks",
    designation: "Floor Care Expert",
    image: team4,
  },
];

const TeamSection = () => {
  return (
    <section className="team-section-layout2 pt-0">
      <div className="container">
        <div className="sec-title text-center black mb-50">
          <div className="sub-title">Our Team</div>
          <h2 className="title">
            The Faces Behind Our Trusted <br />Cleaning Services
          </h2>
        </div>
        <div className="row">
          {teamMembers.map((member, idx) => (
            <div key={idx} className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
              <div className="team-block">
                <div className="inner-box">
                  <div className="image-box">
                    <div className="image">
                      <Link to="/page-team-details">
                        <img src={member.image} alt={member.name} />
                      </Link>
                    </div>
                    <div className="shape-team1">
                      <img src={shapeTeam} alt="Shape" />
                    </div>
                  </div>
                  <div className="content-box">
                    <div className="inner">
                      <div className="info">
                        <h4 className="name">
                          <Link to="/page-team-details">{member.name}</Link>
                        </h4>
                        <span className="designation">{member.designation}</span>
                      </div>
                      <div className="social-icon-style">
                        <i className="share-icon fa-solid fa-share"></i>
                        <ul className="social-links">
                          <li>
                            <Link aria-label="facebook" to="#">
                              <i className="fab fa-facebook"></i>
                            </Link>
                          </li>
                          <li>
                            <Link aria-label="twitter" to="#">
                              <i className="fab fa-twitter"></i>
                            </Link>
                          </li>
                          <li>
                            <Link aria-label="instagram" to="#">
                              <i className="fab fa-instagram"></i>
                            </Link>
                          </li>
                          <li>
                            <Link aria-label="instagram" to="#">
                              <i className="fab fa-instagram"></i>
                            </Link>
                          </li>
                        </ul>
                      </div>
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

export default TeamSection;