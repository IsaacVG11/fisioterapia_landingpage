import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="hero-section" id="inicio">
      <div className="hero-overlay"></div>
      <div className="hero-background-text">
        <span>Elite Sports Physiotherapy</span>
      </div>

      <div className="hero-content fade-in">
        <span className="hero-tagline">ESPECIALISTAS EN EVENTOS MASIVOS</span>
        <h1>
          Fisioterapia de <span className="highlight">Élite</span> para <br />
          tus Eventos Deportivos
        </h1>
        <p>
          Cuidamos el rendimiento y la recuperación de tus participantes con{" "}
          <br />
          estándares profesionales y equipos de alta tecnología.
        </p>

        <div className="hero-actions">
          <button className="btn-primary">Solicitar Presupuesto</button>
          <button className="btn-outline">Ver Servicios</button>
        </div>
      </div>
    </div>
  );
};

export default Hero;
