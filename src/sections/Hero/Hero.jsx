import "./Hero.css";
import { FaArrowRight, FaPlay } from "react-icons/fa";
import HeroImage from "../../assets/Hero.png";

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container hero-container">

        {/* LEFT */}
        <div className="hero-content">

          <span className="hero-tag">
            🚀 Digital Agency for Modern Businesses
          </span>

          <h1>
            We Build
            <br />
            <span>Powerful Digital</span>
            <br />
            Experiences.
          </h1>

          <p>
            We design premium websites, web applications and digital
            experiences that help startups and businesses grow faster online.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">
              Get Started <FaArrowRight />
            </button>

            <button className="secondary-btn">
              <FaPlay />
              View Portfolio
            </button>
          </div>

          <div className="hero-stats">
            <div>
              <h3>100+</h3>
              <span>Projects</span>
            </div>

            <div>
              <h3>98%</h3>
              <span>Satisfaction</span>
            </div>

            <div>
              <h3>24/7</h3>
              <span>Support</span>
            </div>
          </div>

        </div>

        {/* RIGHT */}
        <div className="hero-image">


            <img
              src={HeroImage}
              alt="Nexora Studio"
              className="hero-img"
            />

            <div className="floating-card card-one">
              UI Design
            </div>

            <div className="floating-card card-two">
              Development
            </div>

          </div>


      </div>
    </section>
  );
}