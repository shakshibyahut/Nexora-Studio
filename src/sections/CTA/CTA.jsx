import "./CTA.css";
import { FaArrowRight } from "react-icons/fa";

export default function CTA() {
  return (
    <section className="cta">

      <div className="container">

        <div className="cta-box">

          <div className="cta-content">

            <span className="section-tag">
              LET'S WORK TOGETHER
            </span>

            <h2>
              Ready To Build
              <br />
              Something Amazing?
            </h2>

            <p>
              Whether you're launching a startup or growing an existing
              business, we'll help you build a modern digital experience
              that delivers real results.
            </p>

          </div>

          <div className="cta-buttons">

            <button className="primary-btn">
              Book Free Consultation
              <FaArrowRight />
            </button>

            <button className="secondary-btn">
              View Portfolio
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}