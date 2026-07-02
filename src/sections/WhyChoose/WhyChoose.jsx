import "./WhyChoose.css";
import {
  FaBolt,
  FaShieldAlt,
  FaUsers,
  FaCheckCircle,
} from "react-icons/fa";

const features = [
  {
    icon: <FaBolt />,
    title: "Lightning Fast Delivery",
    desc: "Agile workflow with faster delivery and continuous iterations.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Scalable Architecture",
    desc: "Built with modern technologies that scale with your business.",
  },
  {
    icon: <FaUsers />,
    title: "Dedicated Support",
    desc: "Transparent communication before and after project delivery.",
  },
  {
    icon: <FaCheckCircle />,
    title: "Premium Quality",
    desc: "Pixel-perfect UI, clean code and responsive experiences.",
  },
];

export default function WhyChoose() {
  return (
    <section className="why-section" id="About">
      <div className="container">

        <span className="section-tag">
          WHY CHOOSE NEXORA
        </span>

        <h2 className="why-title">
          Building Digital Products
          <br />
          That Drive Results.
        </h2>

        <p className="why-desc">
          We don't just create beautiful websites.
          We build fast, scalable and conversion-focused
          digital experiences that help businesses grow.
        </p>

        <div className="why-grid">

          {features.map((item, index) => (

            <div className="why-card" key={index}>

              <div className="why-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.desc}</p>

            </div>

          ))}

        </div>

      </div>
    </section>
  );
}