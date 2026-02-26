import React from "react";
import { Link } from "react-router-dom";
import teamMembersImage1 from "../assets/images/resource/team1-1.png";
import teamMembersImage2 from "../assets/images/resource/team1-2.png";
import teamMembersImage3 from "../assets/images/resource/team1-3.png";
import teamMembersImage4 from "../assets/images/resource/team1-4.png";
import teamsShapeImage from "../assets/images/icons/shape-team1.png";

const teamMembers = [
  {
    id: 1,
    name: "Sophia Miller",
    role: "Housekeeping",
    image: teamMembersImage2,
  },
  {
    id: 2,
    name: "James Carter",
    role: "Senior Cleaning",
    image: teamMembersImage3,
  },
  {
    id: 3,
    name: "Mia Davis",
    role: "Residential Cleaning",
    image: teamMembersImage1,
  },
  {
    id: 4,
    name: "Daniel Brooks",
    role: "Floor Care Expert",
    image: teamMembersImage4,
  },
  {
    id: 5,
    name: "Daniel Brooks",
    role: "Floor Care Expert",
    image: teamMembersImage3,
  },
  {
    id: 6,
    name: "Sophia Miller",
    role: "Housekeeping",
    image: teamMembersImage2,
  },
  {
    id: 7,
    name: "James Carter",
    role: "Senior Cleaning",
    image: teamMembersImage3,
  },
  {
    id: 8,
    name: "Mia Davis",
    role: "Residential Cleaning",
    image: teamMembersImage1,
  },
];

const TeamSection = () => {
  return (
    <section className="team-section-layout2">
      <div className="container">
        <div className="row">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="col-xxl-3 col-xl-4 col-lg-4 col-md-6">
              <div className="team-block">
                <div className="inner-box">
                  <div className="image-box">
                    <div className="image">
                      <Link to="/page-team-details">
                        <img
                          src={member.image}
                          alt={member.name}
                          loading="lazy"
                        />
                      </Link>
                    </div>
                    <div className="shape-team1">
                      <img
                        src={teamsShapeImage}
                        alt="shape"
                      />
                    </div>
                  </div>
                  <div className="content-box">
                    <div className="inner">
                      <div className="info">
                        <h4 className="name">
                          <Link to="/page-team-details">
                            {member.name}
                          </Link>
                        </h4>
                        <span className="designation">
                          {member.role}
                        </span>
                      </div>
                      <div className="social-icon-style">
                        <i className="share-icon fa-solid fa-share"></i>
                        <ul className="social-links">
                          <li>
                            <Link aria-label="facebook" href="#">
                              <i className="fab fa-facebook"></i>
                            </Link>
                          </li>
                          <li>
                            <Link aria-label="twitter" href="#">
                              <i className="fab fa-twitter"></i>
                            </Link>
                          </li>
                          <li>
                            <Link aria-label="instagram" href="#">
                              <i className="fab fa-instagram"></i>
                            </Link>
                          </li>
                          <li>
                            <Link aria-label="instagram" href="#">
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