import React from "react";
import "./Footer.css";
import useScrollReveal from "../hooks/useScrollReveal";

const Footer = () => {
  const brandRef = useScrollReveal({ delay: 0 });
  const col2Ref = useScrollReveal({ delay: 100 });
  const col3Ref = useScrollReveal({ delay: 200 });
  const bottomRef = useScrollReveal({ delay: 300 });

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <div className="footer-column brand reveal-left" ref={brandRef}>
          <div className="logo white">
            <div className="logo-icon teal">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <polyline points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polyline>
              </svg>
            </div>
            <span>
              Physio<span>Elite</span>
            </span>
          </div>
          <p>
            Elevando el estándar de cuidado médico en eventos deportivos masivos
            en toda la región. Expertos en alto rendimiento.
          </p>
          <div className="social-links">
            <a href="#">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
              </svg>
            </a>
            <a href="#">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-column reveal-up" ref={col2Ref}>
          <h3>Mapa del sitio</h3>
          <ul>
            <li>
              <a href="#inicio">Inicio</a>
            </li>
            <li>
              <a href="#servicios">Servicios</a>
            </li>
            <li>
              <a href="#precios">Precios</a>
            </li>
            <li>
              <a href="#contacto">Contacto</a>
            </li>
          </ul>
        </div>

        <div className="footer-column reveal-right" ref={col3Ref}>
          <h3>Legal</h3>
          <ul>
            <li>
              <a href="#">Política de Privacidad</a>
            </li>
            <li>
              <a href="#">Términos de Servicio</a>
            </li>
            <li>
              <a href="#">Cookies</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom reveal-up" ref={bottomRef}>
        <p>
          © 2023 PhysioElite Sports Services. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
