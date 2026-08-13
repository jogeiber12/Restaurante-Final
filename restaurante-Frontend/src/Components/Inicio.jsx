import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./usuario.css";

const Inicio = () => {
  const navigate = useNavigate();

useEffect(() => {
    localStorage.removeItem("token");
  }, []);

  return (
    <div className="inicio">
      {/* Banner */}
      <section className="hero">
        <img src="/img/Banner1.jpeg" alt="Banner" />
      </section>

      {/* Nuestra Carta */}
      <section className="carta">
        <div className="container">
          <h2>Nuestra Carta.</h2>
          <p>
            Inspirados en las cocinas más emblemáticas del mundo,
            elaboramos cada plato con ingredientes de primera calidad y
            técnicas culinarias internacionales, creando una experiencia
            gastronómica exclusiva para los paladares más exigentes.
          </p>

          <button
            className="btn-lenua"
            onClick={() => navigate("/menu")}
          >
            Menú
          </button>
        </div>
      </section>

      {/* Experiencia */}
      <section className="experiencia">
        <div className="container experiencia-row">
          <div className="experiencia-texto">
            <p>
              <strong>The Lenua</strong> ofrece una experiencia gastronómica
              de lujo, fusionando los mejores sabores del mundo con un
              servicio excepcional en un ambiente elegante.
            </p>
          </div>

          <div className="experiencia-img-wrap">
            <img
              src="/img/Img1.png"
              alt="Restaurante"
              className="img-restaurante"
            />
          </div>
        </div>
      </section>

      {/* Reservas */}
      <section className="reservas">
        <div className="container">
          <h2>Reservas.</h2>

          <p>
            Si no encuentras disponibilidad, contáctanos por WhatsApp para
            consultar otras opciones.
          </p>

          <ul>
            <li>
              Tolerancia de 15 minutos después de la hora reservada.
            </li>
            <li>
              No se permite el ingreso de mascotas, alimentos, bebidas ni
              decoraciones externas.
            </li>
          </ul>

          <p className="nota-reservas">
            Gracias por tu comprensión. Será un placer recibirte en The Lenua.
          </p>

          <button
            className="btn-lenua"
            onClick={() => navigate("/reserva")}
          >
            Reservar
          </button>
        </div>
      </section>
    </div>
  );
};

export default Inicio;