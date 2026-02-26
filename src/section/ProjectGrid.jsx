import React from "react";
import { Link } from "react-router-dom";
import product1 from "../assets/images/resource/product2-1.jpg";
import product2 from "../assets/images/resource/product2-2.jpg";
import product3 from "../assets/images/resource/product2-3.jpg";
import product4 from "../assets/images/resource/product2-4.jpg";
import product5 from "../assets/images/resource/product2-5.jpg";
import product6 from "../assets/images/resource/product2-6.jpg";

const projects = [
  {
    id: 1,
    title: "Apartment Area Sanitization",
    image: product1,
    tags: ["Apartment", "Clean"],
  },
  {
    id: 2,
    title: "Villa Post-Construction Clean",
    image: product2,
    tags: ["Apartment", "Clean"],
  },
  {
    id: 3,
    title: "Office Pantry Cleaning",
    image: product3,
    tags: ["Apartment", "Clean"],
  },
  {
    id: 4,
    title: "High-Rise Window Wash",
    image: product4,
    tags: ["Apartment", "Clean"],
  },
  {
    id: 5,
    title: "Mall Floor Polishing",
    image: product5,
    tags: ["Apartment", "Clean"],
  },
  {
    id: 6,
    title: "Restaurant Kitchen Cleaning",
    image: product6,
    tags: ["Apartment", "Clean"],
  },
];

const ProjectsSection = () => {
  return (
    <section className="projects-section-layout2 pt-100 pb-100">
      <div className="container">
        <div className="row">
          {projects.map((project) => (
            <div
              key={project.id}
              className="project-block-layout2 col-lg-6 mb-20">
              <div className="inner-block">
                <div className="image">
                  <Link to="/page-project-details">
                    <img src={project.image} alt={project.title} />
                    <img src={project.image} alt={project.title} />
                  </Link>
                </div>
                <div className="content">
                  <h3 className="title">
                    <Link to="/page-project-details">
                      {project.title}
                    </Link>
                  </h3>
                  <div className="sub-title">
                    {project.tags.map((tag, index) => (
                      <div key={index} className="text">
                        {tag}
                      </div>
                    ))}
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

export default ProjectsSection;