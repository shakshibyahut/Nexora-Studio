import "./Process.css";

import {
  FaComments,
  FaClipboardList,
  FaPencilRuler,
  FaLaptopCode,
  FaBug,
  FaRocket,
} from "react-icons/fa";

const steps = [
  {
    icon: <FaComments />,
    title: "Free Consultation",
    desc: "Understanding your business goals and project requirements.",
  },
  {
    icon: <FaClipboardList />,
    title: "Strategy",
    desc: "Planning the perfect roadmap before development begins.",
  },
  {
    icon: <FaPencilRuler />,
    title: "Design",
    desc: "Creating modern UI with a focus on user experience.",
  },
  {
    icon: <FaLaptopCode />,
    title: "Development",
    desc: "Building scalable and high-performance web solutions.",
  },
  {
    icon: <FaBug />,
    title: "Testing",
    desc: "Ensuring quality, speed and cross-device compatibility.",
  },
  {
    icon: <FaRocket />,
    title: "Launch",
    desc: "Deploying your website with ongoing support.",
  },
];

export default function Process() {
  return (
    <section className="process" id="process">

      <div className="container">

        <span className="section-tag">
          OUR PROCESS
        </span>

        <h2 className="process-title">
          From Idea To Launch
          <br />
          In 6 Simple Steps
        </h2>

        <div className="process-line">

          {steps.map((step, index) => (

            <div className="step" key={index}>

              <div className="step-icon">
                {step.icon}
              </div>

              <h3>{step.title}</h3>

              <p>{step.desc}</p>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}