import React from "react";
import { Link } from "react-router-dom";
import ProjectsImage1 from "../../assets/images/resource/product2-1.jpg";
import ProjectsImage2 from "../../assets/images/resource/product2-2.jpg";
import ProjectsImage3 from "../../assets/images/resource/product2-3.jpg";
import ProjectsImage4 from "../../assets/images/resource/product2-4.jpg";
import ProjectsImage5 from "../../assets/images/resource/product2-5.jpg";
import ProjectsImage6  from "../../assets/images/resource/product2-6.jpg";

const projects = [
  {
    id: 1,
    title: "Apartment Area Sanitization",
    category: ["Apartment", "Clean"],
    image: ProjectsImage1,
  },
  {
    id: 2,
    title: "Villa Post-Construction Clean",
    category: ["Apartment", "Clean"],
    image: ProjectsImage2,
  },
  {
    id: 3,
    title: "Office Pantry Cleaning",
    category: ["Apartment", "Clean"],
    image: ProjectsImage3,
  },
  {
    id: 4,
    title: "High-Rise Window Wash",
    category: ["Apartment", "Clean"],
    image: ProjectsImage4,
  },
  {
    id: 5,
    title: "Mall Floor Polishing",
    category: ["Apartment", "Clean"],
    image: ProjectsImage5,
  },
  {
    id: 6,
    title: "Restaurant Kitchen Cleaning",
    category: ["Apartment", "Clean"],
    image: ProjectsImage6,
  },
];

const ProjectsSection2 = () => {
  return (
    <section className="projects-section-layout2">
      <div className="outer-box">
        <div className="inner-container">
          <div className="sec-title text-center">
            <div className="sub-title">Featured Project</div>
            <h2 className="title">
              Selected Case Studies That <br /> Reflect Our Expertise
            </h2>
          </div>
          <div className="inner-row">
            {projects.map((project) => (
              <div key={project.id} className="project-block-layout2">
                <div className="inner-block">
                  <div className="image">
                    <Link to="/page-project-details">
                      <img src={project.image} alt={project.title} />
                      <img src={project.image} alt={project.title} />
                    </Link>
                  </div>
                  <div className="content">
                    <h4 className="title">
                      <Link to="/page-project-details">{project.title}</Link>
                    </h4>
                    <div className="sub-title">
                      {project.category.map((cat, idx) => (
                        <div key={idx} className="text">{cat}</div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <span className="border-style"></span>
        <span className="border-style2"></span>
      </div>
    </section>
  );
};

export default ProjectsSection2;