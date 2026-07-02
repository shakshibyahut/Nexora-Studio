import "./services.css";

import {
  FaGlobe,
  FaLaptopCode,
  FaPalette,
  FaRocket,
  FaArrowRight,
  FaMobileAlt,
} from "react-icons/fa";

const services = [
  {
    icon: <FaGlobe />,
    title: "Website Development",
    desc: "Modern, fast and responsive business websites built for growth.",
  },

  {
    icon: <FaLaptopCode />,
    title: "Web Applications",
    desc: "Custom MERN applications, dashboards and SaaS platforms.",
  },

  {
    icon: <FaPalette />,
    title: "UI / UX Design",
    desc: "Clean interfaces focused on conversions and user experience.",
  },

  {
    icon: <FaMobileAlt />,
    title: "Responsive Design",
    desc: "Pixel-perfect experience across desktop, tablet and mobile.",
  },

  {
    icon: <FaRocket />,
    title: "Startup MVP",
    desc: "Launch your startup quickly with scalable architecture.",
  },

  {
    icon: <FaGlobe />,
    title: "SEO Optimization",
    desc: "Improve visibility and rank higher on search engines.",
  },
];

export default function Services() {
  return (
    <section className="services" id="services">

      <div className="container">

        <span className="section-tag">
          OUR SERVICES
        </span>

        <h2 className="section-title">
          Everything you need to
          <br />
          build your digital presence.
        </h2>

        <p className="section-desc">
          We help startups and businesses create premium digital
          experiences through design, development and strategy.
        </p>

        <div className="services-grid">

          {services.map((item, index) => (

            <div className="service-card" key={index}>

              <div className="service-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

              <button>

                Learn More

                <FaArrowRight />

              </button>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}