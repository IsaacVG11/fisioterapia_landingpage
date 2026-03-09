import React, { useState, useEffect } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menu on nav-link click
  const handleNavClick = () => setMenuOpen(false);

  return (
    <nav
      className={`navbar ${isScrolled ? "scrolled" : ""} ${menuOpen ? "menu-open" : ""}`}
    >
      <div className="navbar-container">
        <a href="#inicio" className="logo" onClick={handleNavClick}>
          <div className="logo-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
            </svg>
          </div>
          <span>
            Physio<span>Elite</span>
          </span>
        </a>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li>
            <a href="#inicio" onClick={handleNavClick}>
              Inicio
            </a>
          </li>
          <li>
            <a href="#servicios" onClick={handleNavClick}>
              Servicios
            </a>
          </li>
          <li>
            <a href="#precios" onClick={handleNavClick}>
              Precios
            </a>
          </li>
          <li>
            <a href="#contacto" onClick={handleNavClick}>
              Contacto
            </a>
          </li>
        </ul>

        <div className="navbar-right">
          <a href="#contacto">
            <button className="btn-agendar" onClick={handleNavClick}>
              Agendar
            </button>
          </a>

          {/* Hamburger */}
          <button
            className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Menú"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
