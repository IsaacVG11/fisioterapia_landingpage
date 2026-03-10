import React, { useRef, useEffect } from "react";
import "./Plans.css";
import useScrollReveal from "../hooks/useScrollReveal";

const plans = [
  {
    title: "Evento Local",
    desc: "Ideal para clubes, ligas deportivas y carreras locales.",
    staff: "1–2",
    features: [
      "Zona de estiramientos equipada",
      "Primeros auxilios básicos",
      "Material de vendaje incluido",
      "Atención hasta 200 atletas",
    ],
    cta: "Solicitar Cotización",
  },
  {
    title: "Maratón / Gran Fondo",
    desc: "Para eventos de alta exigencia y gran afluencia de participantes.",
    staff: "5–10",
    recommended: true,
    features: [
      "Masaje de descarga post-meta",
      "Crioterapia y Presoterapia",
      "Coordinador médico en sitio",
      "Informe de asistencias final",
      "Atención hasta 2 000 atletas",
    ],
    cta: "Empezar Ahora",
  },
  {
    title: "Gran Escala",
    desc: "Personalizado para eventos con miles de atletas simultáneos.",
    staff: "10+",
    features: [
      "Personal ilimitado y adaptable",
      "Carpas de recuperación masiva",
      "Logística integral 360°",
      "Soporte multi-disciplinario",
    ],
    cta: "Contactar Equipo",
  },
];

/* Card with its own reveal hook */
const PlanCard = ({ plan, index }) => {
  const ref = useScrollReveal({ delay: index * 120 });

  return (
    <div
      className={`plan-card reveal-up ${plan.recommended ? "recommended" : ""}`}
      ref={ref}
    >
      {plan.recommended && <div className="badge">⭐ RECOMENDADO</div>}

      <div className="plan-top">
        <h3>{plan.title}</h3>
        <p className="plan-desc">{plan.desc}</p>

        <div className="plan-price">
          <span className="amount">{plan.staff}</span>
          <span className="unit">Fisioterapeutas</span>
        </div>
      </div>

      <ul className="plan-features">
        {plan.features.map((feature, i) => (
          <li key={i}>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="check-icon"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>

      <button
        className={`plan-cta ${plan.recommended ? "plan-cta--light" : ""}`}
      >
        {plan.cta}
      </button>
    </div>
  );
};

const Plans = () => {
  const headerRef = useScrollReveal({ delay: 0 });

  return (
    <section className="plans-section" id="precios">
      <div className="plans-header reveal-down" ref={headerRef}>
        <span className="section-tag">Planes &amp; Precios</span>
        <h2>Planes para cada Desafío</h2>
        <p>
          Soluciones escalables adaptadas al volumen de atletas y la complejidad
          logística de tu evento deportivo.
        </p>
      </div>

      <div className="plans-grid">
        {plans.map((plan, index) => (
          <PlanCard key={index} plan={plan} index={index} />
        ))}
      </div>
    </section>
  );
};

export default Plans;
