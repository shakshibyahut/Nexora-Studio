import "./FeatureProject.css";
import {
  FaArrowRight,
  FaExternalLinkAlt,
} from "react-icons/fa";

import Restaurant from "../../assets/projects/restaurant.jpg";
import RealEstate from "../../assets/projects/realestate.jpg";
import Dashboard from "../../assets/projects/dashboard.jpg";
import Gym from "../../assets/projects/gym.jpg";

const projects = [
  {
    image: Restaurant,
    title: "Restaurant Website",
    category: "Food & Restaurant",
    description:
      "Premium website for restaurants with online reservations, menu showcase and modern responsive design.",
    tech: ["React", "Node.js", "MongoDB"],
  },

  {
    image: RealEstate,
    title: "Real Estate Website",
    category: "Property",
    description:
      "Luxury property platform with listings, search filters and interactive property pages.",
    tech: ["React", "Express", "MongoDB"],
  },

  {
    image: Dashboard,
    title: "SaaS Dashboard",
    category: "Admin Panel",
    description:
      "Analytics dashboard with charts, user management and business insights.",
    tech: ["React", "Node", "Chart.js"],
  },

  {
    image: Gym,
    title: "Gym & Fitness",
    category: "Fitness",
    description:
      "Modern landing page for gyms with membership plans and trainer showcase.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
];

export default function FeatureProject() {
  return (
    <section className="projects" id="portfolio">

      <div className="container">

        <div className="projects-header">

          <div>

            <span className="section-tag">
              FEATURED PROJECTS
            </span>

            <h2>
              Solutions We Design
              <br />
              For Modern Businesses.
            </h2>

          </div>

          <button className="view-btn">

            View Portfolio

            <FaArrowRight />

          </button>

        </div>

        <div className="projects-grid">

          {projects.map((project, index) => (

            <div className="project-card" key={index}>

              <div className="project-image">

                <img
                  src={project.image}
                  alt={project.title}
                />

              </div>

              <div className="project-content">

                <span className="category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">

                  {project.tech.map((item, i) => (
                    <span key={i}>{item}</span>
                  ))}

                </div>

                <button className="live-btn">

                  Live Preview

                  <FaExternalLinkAlt />

                </button>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}