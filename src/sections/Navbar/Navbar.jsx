import { useEffect, useState } from "react";
import "./Navbar.css";

import {
  FaArrowRight,
  FaBars,
  FaTimes,
} from "react-icons/fa";

const links = [
  "Home",
  "Services",
  "Portfolio",
  "Process",
  "About",
  "FAQ",
  "Contact",
];

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {

    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  useEffect(() => {

    if(menuOpen){
      document.body.style.overflow="hidden";
    }
    else{
      document.body.style.overflow="auto";
    }

  },[menuOpen]);

  return (

    <header className={`navbar ${scrolled ? "active" : ""}`}>

      <div className="container nav-wrapper">

        {/* LOGO */}

        <a href="/" className="logo">

          <div className="logo-icon">
            N
          </div>

          <div className="logo-text">

            <h2>Nexora</h2>

            <span>Studio</span>

          </div>

        </a>

        {/* DESKTOP MENU */}

        <nav className="desktop-menu">

          {links.map((item,index)=>(
         <a href={`#${item.toLowerCase().replace(/\s+/g, "")}`} key={index}>
              {item}
            </a>
          ))}

        </nav>

        {/* CTA */}

        <button className="nav-btn">

          Free Consultation

          <FaArrowRight/>

        </button>

        {/* MOBILE BUTTON */}

        <button
        className="menu-btn"
        onClick={()=>setMenuOpen(!menuOpen)}
        >

          {menuOpen ? <FaTimes/> : <FaBars/>}

        </button>

      </div>

      {/* MOBILE MENU */}

      <div className={`mobile-menu ${menuOpen ? "show" : ""}`}>

        {links.map((item,index)=>(

        <a
  href={`#${item.toLowerCase().replace(/\s+/g, "")}`}
  key={index}
  onClick={() => setMenuOpen(false)}
>
            {item}

          </a>

        ))}

        <button className="mobile-btn">

          Free Consultation

        </button>

      </div>

    </header>

  );

}