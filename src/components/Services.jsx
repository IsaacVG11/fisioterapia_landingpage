import React, { useState, useEffect, useCallback, useRef } from "react";
import "./Services.css";
import useScrollReveal from "../hooks/useScrollReveal";
import service1 from "../assets/service1.png";
import service2 from "../assets/service2.png";

const servicesData = [
  {
    id: 1,
    badge: "Pre-Evento",
    title: "Post-Evento",
    description:
      "Aceleramos la eliminación de desechos metabólicos y reducimos la fatiga muscular inmediata con técnicas de recuperación activa y pasiva.",
    image: service1,
    stat: "40%",
    statLabel: "menos tiempo de recuperación",
  },
  {
    id: 2,
    badge: "Prevención",
    title: "Vendaje Funcional",
    description:
      "Aplicación de vendajes técnicos y Kinesio Taping para soporte articular óptimo sin limitar el rango de movimiento del atleta.",
    image: service2,
    stat: "98%",
    statLabel: "efectividad en soporte",
  },
  {
    id: 3,
    badge: "Recuperación",
    title: "Masaje de Descarga",
    description:
      "Liberación miofascial profunda y estiramientos asistidos para prevenir lesiones post-esfuerzo y acelerar la recuperación muscular.",
    image: service1,
    stat: "3×",
    statLabel: "más rápida recuperación",
  },
  {
    id: 4,
    badge: "Alta Tecnología",
    title: "Crioterapia",
    description:
      "Aplicación localizada de frío terapéutico para reducir inflamación aguda, aliviar el dolor y acelerar los procesos de recuperación tisular.",
    image: service2,
    stat: "15min",
    statLabel: "por sesión de tratamiento",
  },
];

const AUTOPLAY_DELAY = 4500;

const Services = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const autoplayRef = useRef(null);

  const goToSlide = useCallback(
    (index) => {
      if (isAnimating) return;
      setIsAnimating(true);
      setCurrentIndex((index + servicesData.length) % servicesData.length);
      setTimeout(() => setIsAnimating(false), 500);
    },
    [isAnimating],
  );

  const nextSlide = useCallback(() => {
    goToSlide(currentIndex + 1);
  }, [currentIndex, goToSlide]);

  const prevSlide = useCallback(() => {
    goToSlide(currentIndex - 1);
  }, [currentIndex, goToSlide]);

  // autoplay
  useEffect(() => {
    if (isPaused) return;
    autoplayRef.current = setInterval(nextSlide, AUTOPLAY_DELAY);
    return () => clearInterval(autoplayRef.current);
  }, [isPaused, nextSlide]);

  const headerRef = useScrollReveal({ delay: 0 });
  const carouselRef = useScrollReveal({ delay: 150 });

  return (
    <section className="services-section" id="servicios">
      <div className="services-header reveal-down" ref={headerRef}>
        <span className="section-tag">Lo que ofrecemos</span>
        <h2>Nuestros Servicios</h2>
        <p>
          Soluciones terapéuticas diseñadas específicamente para el entorno
          deportivo de alta competencia y exigencia física.
        </p>
      </div>

      <div
        className="carousel-wrapper reveal-scale"
        ref={carouselRef}
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        {/* Cards */}
        <div className="carousel-stage">
          {servicesData.map((service, index) => {
            const offset =
              (index - currentIndex + servicesData.length) %
              servicesData.length;
            // visible: 0=active, 1=next, last=prev
            let position = "hidden";
            if (offset === 0) position = "active";
            else if (offset === 1) position = "next";
            else if (offset === servicesData.length - 1) position = "prev";

            return (
              <div
                className={`service-card card-${position}`}
                key={service.id}
                onClick={() => position !== "active" && goToSlide(index)}
              >
                <div className="service-image">
                  <img src={service.image} alt={service.title} />
                  <span className="service-badge">{service.badge}</span>
                </div>
                <div className="service-info">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <div className="service-stat">
                    <span className="stat-number">{service.stat}</span>
                    <span className="stat-label">{service.statLabel}</span>
                  </div>
                  <button className="service-cta">
                    Saber más
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                    >
                      <polyline points="9 18 15 12 9 6" />
                    </svg>
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Controls */}
        <div className="carousel-controls">
          <button className="nav-btn" onClick={prevSlide} aria-label="Anterior">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div className="carousel-dots">
            {servicesData.map((_, i) => (
              <button
                key={i}
                className={`dot ${i === currentIndex ? "active" : ""}`}
                onClick={() => goToSlide(i)}
                aria-label={`Ir al servicio ${i + 1}`}
              />
            ))}
          </div>

          <button
            className="nav-btn"
            onClick={nextSlide}
            aria-label="Siguiente"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Progress bar */}
        <div className="progress-bar" key={currentIndex}>
          <div className={`progress-fill ${isPaused ? "paused" : ""}`} />
        </div>
      </div>
    </section>
  );
};

export default Services;
