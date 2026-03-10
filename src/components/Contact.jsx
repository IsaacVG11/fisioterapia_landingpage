import React from "react";
import "./Contact.css";
import useScrollReveal from "../hooks/useScrollReveal";

const Contact = () => {
  const cardRef = useScrollReveal({ delay: 0 });

  return (
    <section className="contact-section" id="contacto">
      <div className="contact-card reveal-scale" ref={cardRef}>
        <h2>Solicita tu Presupuesto</h2>
        <p>Cuéntanos sobre tu evento y diseñaremos el plan perfecto.</p>

        <form className="contact-form">
          <div className="form-row">
            <div className="form-group">
              <label>Nombre Completo</label>
              <input type="text" placeholder="Ej. Juan Pérez" />
            </div>
            <div className="form-group">
              <label>Empresa / Organizador</label>
              <input type="text" placeholder="Nombre de la entidad" />
            </div>
          </div>

          <div className="form-group">
            <label>Tipo de Evento</label>
            <select>
              <option>Carrera de Montaña (Trail)</option>
              <option>Maratón de Ciudad</option>
              <option>Triatlón / Ironman</option>
              <option>Torneo Deportivo</option>
              <option>Evento Privado</option>
            </select>
          </div>

          <div className="form-group">
            <label>Mensaje</label>
            <textarea placeholder="Detalles adicionales..." rows="4"></textarea>
          </div>

          <button type="submit" className="btn-submit">
            Enviar Solicitud
          </button>
        </form>
      </div>
    </section>
  );
};

export default Contact;
