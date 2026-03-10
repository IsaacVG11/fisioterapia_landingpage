import React, { useEffect, useRef, useState } from "react";
import "./Hero.css";

/* ── Floating Particles ─────────────────────────────── */
const NUM_PARTICLES = 22;
const particles = Array.from({ length: NUM_PARTICLES }, (_, i) => ({
  id: i,
  size: Math.random() * 4 + 2, // 2–6 px
  x: Math.random() * 100, // % from left
  y: Math.random() * 100, // % from top
  duration: Math.random() * 12 + 8, // 8–20 s
  delay: Math.random() * -15, // stagger
  opacity: Math.random() * 0.35 + 0.1, // 0.10–0.45
}));

/* ── Hero Component ─────────────────────────────────── */
const Hero = () => {
  const heroRef = useRef(null);
  const contentRef = useRef(null);
  const glowRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const rafRef = useRef(null);
  const targetRef = useRef({ x: 0, y: 0 });
  const currentRef = useRef({ x: 0, y: 0 });

  /* Smooth magnetic parallax via rAF lerp */
  useEffect(() => {
    const lerp = (a, b, t) => a + (b - a) * t;

    const tick = () => {
      currentRef.current.x = lerp(
        currentRef.current.x,
        targetRef.current.x,
        0.07,
      );
      currentRef.current.y = lerp(
        currentRef.current.y,
        targetRef.current.y,
        0.07,
      );

      const { x, y } = currentRef.current;

      if (contentRef.current) {
        contentRef.current.style.transform = `translate(${x * 18}px, ${y * 12}px)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate(${x * -30}px, ${y * -20}px)`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  const handleMouseMove = (e) => {
    const rect = heroRef.current.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    // normalise to -1 … +1
    targetRef.current = {
      x: (e.clientX - cx) / (rect.width / 2),
      y: (e.clientY - cy) / (rect.height / 2),
    };
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleMouseLeave = () => {
    targetRef.current = { x: 0, y: 0 };
    setIsHovered(false);
  };

  return (
    <div
      className="hero-section"
      id="inicio"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
    >
      {/* Dynamic cursor glow */}
      {isHovered && (
        <div
          className="hero-cursor-glow"
          style={{ left: mousePos.x, top: mousePos.y }}
        />
      )}

      {/* Animated gradient orb that counter-moves */}
      <div className="hero-glow-orb" ref={glowRef} />

      {/* Static radial overlay */}
      <div className="hero-overlay" />

      {/* Floating particles */}
      <div className="hero-particles" aria-hidden="true">
        {particles.map((p) => (
          <span
            key={p.id}
            className="hero-particle"
            style={{
              width: p.size,
              height: p.size,
              left: `${p.x}%`,
              top: `${p.y}%`,
              opacity: p.opacity,
              animationDuration: `${p.duration}s`,
              animationDelay: `${p.delay}s`,
            }}
          />
        ))}
      </div>

      {/* Large background text */}
      <div className="hero-background-text" aria-hidden="true">
        <span>Elite Sports Physiotherapy</span>
      </div>

      {/* Main content — moves with mouse */}
      <div className="hero-content fade-in" ref={contentRef}>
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
