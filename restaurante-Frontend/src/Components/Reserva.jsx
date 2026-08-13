import React, { useState, useEffect, useMemo } from "react";

import "./usuario.css";

import {
  getMesas,
  crearReserva,
  getReservas,
} from "../services/api";

import {
  generarHorariosReserva,
  filtrarHorariosFuturos,
} from "../utils/horarios";

import {
  getFechaHoyLocal,
  seSuperponenReservas,
} from "../utils/fechas";

const ZONAS = ["Terraza", "Salon Principal", "Bar"];

export default function Reserva() {
  const [form, setForm] = useState({
    nombre: "",
    correo: "",
    telefono: "",
    fecha: "",
    hora: "",
    personas: "",
    zona: ZONAS[0],
    mesa: null,
  });

  const [mesas, setMesas] = useState([]);

  // NUEVO: guardamos las reservas existentes
  const [reservas, setReservas] = useState([]);

  const [cargandoMesas, setCargandoMesas] = useState(true);
  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState("");
  const [exito, setExito] = useState(false);

  const horariosBase = useMemo(
    () => generarHorariosReserva(),
    []
  );

  const horariosDisponibles = useMemo(
    () => filtrarHorariosFuturos(horariosBase, form.fecha),
    [horariosBase, form.fecha]
  );

  useEffect(() => {
    cargarMesas();
  }, []);

  // Cargar mesas y reservas existentes
  const cargarMesas = async () => {
    setCargandoMesas(true);

    try {
      const [mesasData, reservasData] = await Promise.all([
        getMesas(),
        getReservas(),
      ]);

      setMesas(mesasData);
      setReservas(reservasData);
    } catch (err) {
      setError("No se pudo cargar la disponibilidad de mesas.");
    } finally {
      setCargandoMesas(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleZonaChange = (e) => {
    setForm((prev) => ({
      ...prev,
      zona: e.target.value,
      mesa: null,
    }));
  };

  const handleMesaSelect = (mesaId) => {
    setForm((prev) => ({
      ...prev,
      mesa: mesaId,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.mesa) {
      setError("Por favor selecciona una mesa.");
      return;
    }

    setEnviando(true);

    try {
      await crearReserva({
        mesa_id: form.mesa,
        cliente_nombre: form.nombre,
        cliente_correo: form.correo,
        cliente_telefono: form.telefono,
        fecha: form.fecha,
        hora: form.hora,
        personas: Number(form.personas),
        // estado se deja sin enviar,
        // el backend pone "Pendiente" por defecto
      });

      setExito(true);

      setForm({
        nombre: "",
        correo: "",
        telefono: "",
        fecha: "",
        hora: "",
        personas: "",
        zona: ZONAS[0],
        mesa: null,
      });

      // Actualizamos las reservas después de crear una nueva
      const reservasActualizadas = await getReservas();
      setReservas(reservasActualizadas);

    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  /*
   * Verifica si una mesa ya está ocupada
   * para la fecha y hora seleccionadas.
   */
  const mesaEstaOcupada = (mesaId) => {
    // Si todavía no seleccionó fecha u hora,
    // no filtramos las mesas por horario.
    if (!form.fecha || !form.hora) {
      return false;
    }

    return reservas.some(
      (r) =>
        r.mesa_id === mesaId &&
        r.estado !== "Cancelada" &&
        seSuperponenReservas(
          r.fecha,
          r.hora,
          form.fecha,
          form.hora
        )
    );
  };

  /*
   * Solo mostramos mesas:
   * - De la zona seleccionada
   * - Que no estén fuera de servicio
   * - Que no estén ocupadas en la fecha/hora seleccionadas
   */
  const mesasDeLaZona = mesas.filter(
    (m) =>
      m.zona === form.zona &&
      m.estado !== "Fuera de Servicio" &&
      !mesaEstaOcupada(m.id)
  );

  /*
   * Si el cliente ya tenía seleccionada una mesa
   * y luego cambia la fecha/hora/zona haciendo que
   * esa mesa ya no esté disponible, la deseleccionamos.
   */
  useEffect(() => {
    if (
      form.mesa &&
      !mesasDeLaZona.some((m) => m.id === form.mesa)
    ) {
      setForm((prev) => ({
        ...prev,
        mesa: null,
      }));
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [form.fecha, form.hora, form.zona, mesas, reservas]);

  return (
    <div className="reserva-page">

      {/* Hero con imagen de fondo y tarjeta del formulario */}
      <section
        className="reserva-hero"
        style={{
          backgroundImage: `url(${process.env.PUBLIC_URL}/img/fondo.png)`,
        }}
      >
        <div className="reserva-hero-overlay"></div>

        <div className="reserva-card">
          <h1>Reserva tu Mesa.</h1>

          {error && (
            <p style={{ color: "red" }}>
              {error}
            </p>
          )}

          <form
            className="reserva-form"
            onSubmit={handleSubmit}
          >
            <div className="form-row">
              <label htmlFor="nombre">Nombre:</label>

              <input
                type="text"
                id="nombre"
                name="nombre"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="correo">Correo:</label>

              <input
                type="email"
                id="correo"
                name="correo"
                value={form.correo}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="telefono">Teléfono:</label>

              <input
                type="tel"
                id="telefono"
                name="telefono"
                value={form.telefono}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="fecha">Fecha:</label>

              <input
                type="date"
                id="fecha"
                name="fecha"
                value={form.fecha}
                onChange={handleChange}
                min={getFechaHoyLocal()}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="hora">Hora:</label>

              <select
                id="hora"
                name="hora"
                value={form.hora}
                onChange={handleChange}
                required
              >
                <option value="">
                  -- Selecciona --
                </option>

                {horariosDisponibles.map((h) => (
                  <option
                    key={h.value}
                    value={h.value}
                  >
                    {h.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label htmlFor="personas">Personas:</label>

              <input
                type="number"
                id="personas"
                name="personas"
                min="1"
                max="20"
                value={form.personas}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-row">
              <label htmlFor="zona">Zona:</label>

              <select
                id="zona"
                name="zona"
                value={form.zona}
                onChange={handleZonaChange}
              >
                {ZONAS.map((z) => (
                  <option
                    key={z}
                    value={z}
                  >
                    {z}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row mesa-row">
              <label>Mesa</label>

              {cargandoMesas ? (
                <p>Cargando mesas...</p>
              ) : (
                <div className="mesa-selector">

                  {mesasDeLaZona.map((m) => (
                    <button
                      type="button"
                      key={m.id}
                      className={`mesa-btn ${
                        form.mesa === m.id
                          ? "mesa-btn-active"
                          : ""
                      }`}
                      onClick={() =>
                        handleMesaSelect(m.id)
                      }
                      title={`Capacidad: ${m.capacidad}`}
                    >
                      {m.numero}
                    </button>
                  ))}

                  {mesasDeLaZona.length === 0 && (
                    <p>
                      No hay mesas disponibles para
                      esta fecha y hora.
                    </p>
                  )}

                </div>
              )}
            </div>

            <button
              type="submit"
              className="btn-lenua btn-reservar"
              disabled={enviando}
            >
              {enviando
                ? "Enviando..."
                : "Reservar"}
            </button>
          </form>
        </div>
      </section>

      {/* Información adicional */}
      <section className="reserva-info">
        <div className="container">
          <h2>Información.</h2>

          <p>
            Si no encuentras disponibilidad en el
            horario deseado, contáctanos por WhatsApp
            y con gusto verificaremos si es posible
            asignarte una mesa.
          </p>

          <p>
            Agradecemos tu preferencia y esperamos
            darte la bienvenida muy pronto en
            The Lenua.
          </p>

          {exito && (
            <div
              style={{
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                background: "rgba(0,0,0,0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 2000,
              }}
              onClick={() => setExito(false)}
            >
              <div
                style={{
                  background: "white",
                  borderRadius: "16px",
                  padding: "40px 32px",
                  width: "380px",
                  maxWidth: "90%",
                  textAlign: "center",
                  boxShadow:
                    "0 10px 40px rgba(0,0,0,0.3)",
                }}
                onClick={(e) =>
                  e.stopPropagation()
                }
              >
                <div
                  style={{
                    width: "64px",
                    height: "64px",
                    borderRadius: "50%",
                    background: "#e6f7ee",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 20px",
                    fontSize: "32px",
                  }}
                >
                  ✅
                </div>

                <h2
                  style={{
                    margin: "0 0 12px",
                    color: "#1a1a1a",
                    fontSize: "22px",
                  }}
                >
                  ¡Reserva registrada!
                </h2>

                <p
                  style={{
                    color: "#555",
                    fontSize: "15px",
                    lineHeight: "1.5",
                    margin: "0 0 24px",
                  }}
                >
                  Hemos recibido tu solicitud.
                  Te contactaremos pronto para
                  confirmarla.
                </p>

                <button
                  onClick={() => setExito(false)}
                  style={{
                    background: "#1a1a1a",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    padding: "12px 32px",
                    fontSize: "15px",
                    cursor: "pointer",
                  }}
                >
                  Aceptar
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
