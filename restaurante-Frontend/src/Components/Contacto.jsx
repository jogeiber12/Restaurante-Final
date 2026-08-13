import React from "react";
import "./usuario.css";

export default function Contacto() {
  const direccion = "Av. Jose Pardo 603, Miraflores, Lima, Perú";
  const mapsQuery = encodeURIComponent(direccion);
  const mapsEmbedUrl = `https://www.google.com/maps?q=${mapsQuery}&output=embed`;
  const mapsLinkUrl = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

  return (
    <div className="contacto-page">
      {/* Hero con dirección */}
      <section
        className="contacto-hero"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/img/Banner2.png)`,
        }}
      >
        <div className="contacto-hero-overlay"></div>
        <div className="contacto-hero-content">
          <h1>Av. Jose Pardos 603.</h1>
          <p>Miraflores · Lima · Perú</p>
        </div>
      </section>

      {/* Cómo llegar + Datos de contacto */}
      <section className="contacto-info">
        <div className="container contacto-info-grid">
          <div className="contacto-como-llegar">
            <span className="eyebrow">Cómo llegar</span>
            <h2>En el corazón de Miraflores</h2>
            <p>
              Si vienes en taxi o app, indica a seis cuadras del parque
              Kennedy.
            </p>
            <a href={mapsLinkUrl} target="_blank" rel="noopener noreferrer">
              Abrir en Google Maps  →
            </a>
          </div>

          <div className="contacto-datos">
            <div className="dato-bloque">
              <h3>Horario de Atención:</h3>
              <p>Lunes a Sábado 12:00pm - 10:00pm</p>
              <p>Domingos 12:00pm - 8:00pm</p>
            </div>

            <div className="dato-bloque">
              <h3>Teléfonos:</h3>
              <p>(01) 444-4032 / 960-466-754</p>
            </div>

            <div className="dato-bloque">
              <h3>Eventos y Reservas:</h3>
              <p>
                <a href="mailto:reservas@thelenua.com">
                  reservas@TheLenua.com
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mapa */}
      <section className="contacto-mapa">
        <iframe
          title="Ubicación The Lenua"
          src={mapsEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </div>
  );
}