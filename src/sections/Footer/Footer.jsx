import "./Footer.css";

import {
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

export default function Footer() {

  return (

    <footer className="footer">

      <div className="container">

        <div className="footer-top">

          {/* Left */}

          <div className="footer-brand">

            <h2>
              Nexora <span>Studio</span>
            </h2>

            <p>
              We build modern websites and digital experiences
              that help businesses grow online.
            </p>

            <div className="social-links">

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaGithub />
              </a>

              <a href="#">
                <FaEnvelope />
              </a>

            </div>

          </div>

          {/* Quick Links */}

          <div className="footer-links">

            <h4>Quick Links</h4>

            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>

          </div>

          {/* Services */}

          <div className="footer-links">

            <h4>Services</h4>

            <a href="#">Website Design</a>
            <a href="#">Web Development</a>
            <a href="#">UI / UX Design</a>
            <a href="#">Landing Pages</a>

          </div>

          {/* Contact */}

          <div className="footer-links">

            <h4>Contact</h4>

            <p>📍 India</p>
            <p>📧 hello@nexorastudio.com</p>
            <p>📞 +91 XXXXX XXXXX</p>

          </div>

        </div>

        <div className="footer-bottom">

          <p>
            © 2026 Nexora Studio. All rights reserved.
          </p>

          <div>

            <a href="#">Privacy Policy</a>

            <a href="#">Terms</a>

          </div>

        </div>

      </div>

    </footer>

  );

}