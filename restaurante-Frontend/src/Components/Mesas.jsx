import React, { useState, useMemo, useEffect } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Mesas.css";
import {
  getMesas,
  crearMesa,
  actualizarMesa,
  eliminarMesa,
  getReservas,
  actualizarReserva,
} from "../services/api";
import { getFechaHoyLocal } from "../utils/fechas";

const ZONAS = ["Terraza", "Salon Principal", "Bar"];

// Cantidad de mesas que se muestran por página
const MESAS_POR_PAGINA = 6;

export default function Mesas() {
  const [mesas, setMesas] = useState([]);
  const [reservasHoy, setReservasHoy] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [zona, setZona] = useState(ZONAS[0]);
  const [pagina, setPagina] = useState(1);

  // Modal de crear/editar/ver mesa
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoModal, setModoModal] = useState("crear");
  const [mesaEditando, setMesaEditando] = useState(null);
  const [form, setForm] = useState({
    numero: "",
    zona: ZONAS[0],
    capacidad: "",
    estado: "Libre",
  });
  const [guardando, setGuardando] = useState(false);
  const [errorForm, setErrorForm] = useState("");
  const [turnoAConfirmar, setTurnoAConfirmar] = useState(null);

  const hoy = getFechaHoyLocal();

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setCargando(true);
    setError("");
    try {
      const [mesasData, reservasData] = await Promise.all([
        getMesas(),
        getReservas(),
      ]);
      setMesas(mesasData);
      setReservasHoy(
        reservasData.filter(
          (r) => r.fecha === hoy && r.estado !== "Cancelada"
        )
      );
    } catch (err) {
      setError("No se pudieron cargar las mesas. Verifica que el servidor esté corriendo.");
    } finally {
      setCargando(false);
    }
  };

  const mesasZona = useMemo(
    () => mesas.filter((m) => m.zona === zona),
    [mesas, zona]
  );

  const totalPaginas = Math.max(
    1,
    Math.ceil(mesasZona.length / MESAS_POR_PAGINA)
  );
  const paginaActual = Math.min(pagina, totalPaginas);

  const mesasPagina = useMemo(() => {
    const inicio = (paginaActual - 1) * MESAS_POR_PAGINA;
    return mesasZona.slice(inicio, inicio + MESAS_POR_PAGINA);
  }, [mesasZona, paginaActual]);

  const handleZonaChange = (valor) => {
    setZona(valor);
    setPagina(1);
  };

  const turnosDeMesa = (mesaId) =>
    reservasHoy
      .filter((r) => r.mesa_id === mesaId)
      .sort((a, b) => a.hora.localeCompare(b.hora));

  // Clase de borde según lo más "urgente" que tenga la mesa hoy
  const claseTarjeta = (mesa, turnos) => {
    if (mesa.estado === "Fuera de Servicio") return "mesa-card-fuera";
    if (turnos.some((t) => t.estado === "Confirmada")) return "mesa-card-confirmada";
    if (turnos.some((t) => t.estado === "Pendiente")) return "mesa-card-pendiente";
    return "";
  };

  // ===== Modal MESA: crear/editar/ver =====

  const handleAgregarMesa = () => {
    setModoModal("crear");
    setMesaEditando(null);
    setForm({ numero: "", zona: zona, capacidad: "", estado: "Libre" });
    setErrorForm("");
    setModalAbierto(true);
  };

  const handleVer = (mesa) => {
    setModoModal("ver");
    setMesaEditando(mesa);
    setForm({
      numero: mesa.numero,
      zona: mesa.zona,
      capacidad: mesa.capacidad,
      estado: mesa.estado,
    });
    setModalAbierto(true);
  };

  const handleEditar = (mesa) => {
    setModoModal("editar");
    setMesaEditando(mesa);
    setForm({
      numero: mesa.numero,
      zona: mesa.zona,
      capacidad: mesa.capacidad,
      estado: mesa.estado,
    });
    setErrorForm("");
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setMesaEditando(null);
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setErrorForm("");

    try {
      const payload = {
        numero: form.numero,
        zona: form.zona,
        capacidad: Number(form.capacidad),
        estado: form.estado,
      };

      if (modoModal === "crear") {
        await crearMesa(payload);
      } else if (modoModal === "editar") {
        await actualizarMesa(mesaEditando.id, payload);
      }

      cerrarModal();
      await cargarDatos();
    } catch (err) {
      setErrorForm(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (mesa) => {
    if (!window.confirm(`¿Seguro que quieres eliminar la Mesa ${mesa.numero}?`)) {
      return;
    }
    try {
      await eliminarMesa(mesa.id);
      await cargarDatos();
    } catch (err) {
      alert("No se pudo eliminar: " + err.message);
    }
  };

  const solicitarLiberarTurno = (reserva) => {
  setTurnoAConfirmar(reserva);
};

const cancelarSolicitud = () => {
  setTurnoAConfirmar(null);
};

const confirmarLiberarTurno = async () => {
  if (!turnoAConfirmar) return;
  try {
    await actualizarReserva(turnoAConfirmar.id, { estado: "Cancelada" });
    setTurnoAConfirmar(null);
    await cargarDatos();
  } catch (err) {
    alert("No se pudo liberar el turno: " + err.message);
  }
};

  return (
    <>
      <AdminNavbar />
      <div className="mesas-page">
        <div className="mesas-container">
          <div className="mesas-top-row">
            <div className="mesas-zona-group">
              <label className="mesas-zona-label">Zona:</label>
              <select
                value={zona}
                onChange={(e) => handleZonaChange(e.target.value)}
                className="mesas-zona-select"
              >
                {ZONAS.map((z) => (
                  <option key={z} value={z}>
                    {z}
                  </option>
                ))}
              </select>
            </div>

            <button className="mesas-btn-primary" onClick={handleAgregarMesa}>
              + Agregar mesa
            </button>
          </div>

          <h3 className="mesas-zona-titulo">{zona}</h3>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {cargando ? (
            <p>Cargando mesas...</p>
          ) : (
            <>
              <div className="mesas-grid">
                {mesasPagina.map((m) => {
                  const turnos = turnosDeMesa(m.id);
                  const fueraDeServicio = m.estado === "Fuera de Servicio";

                  return (
                    <div
                      key={m.id}
                      className={`mesa-card ${claseTarjeta(m, turnos)}`}
                    >
                      <div className="mesa-card-header">Mesa {m.numero}</div>
                      <div className="mesa-card-body">
                        <p>Capacidad: {m.capacidad}</p>

                        {fueraDeServicio && (
                          <span className="mesa-estado-badge mesa-badge-fuera">
                            Fuera de Servicio
                          </span>
                        )}

                        {!fueraDeServicio && turnos.length === 0 && (
                          <span className="mesa-estado-badge mesa-badge-libre">
                            Libre
                          </span>
                        )}
                      </div>

                      {!fueraDeServicio && turnos.length > 0 && (
                        <div className="mesa-turnos">
                          {turnos.map((t) => (
                            <div
                              key={t.id}
                              className={`mesa-turno ${
                                t.estado === "Confirmada"
                                  ? "mesa-turno-confirmada"
                                  : "mesa-turno-pendiente"
                              }`}
                            >
                              <span className="mesa-turno-info">
                                🕐 {t.hora.slice(0, 5)} - {t.cliente_nombre}
                                <span className="mesa-turno-estado">
                                  {t.estado}
                                </span>
                              </span>
                              <button
                                className="mesa-btn-liberar"
                                onClick={() => solicitarLiberarTurno(t)}
                              >
                                ❌ Cancelar 
                              </button>
                            </div>
                          ))}
                        </div>
                      )}

                      <div className="mesa-card-acciones">
                        <button
                          className="mesas-icon-btn"
                          title="Ver"
                          onClick={() => handleVer(m)}
                        >
                          👁️
                        </button>
                        <button
                          className="mesas-icon-btn"
                          title="Editar"
                          onClick={() => handleEditar(m)}
                        >
                          ✏️
                        </button>
                        <button
                          className="mesas-icon-btn"
                          title="Eliminar"
                          onClick={() => handleEliminar(m)}
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                  );
                })}
                {mesasPagina.length === 0 && (
                  <p className="mesas-vacio">No hay mesas en esta zona.</p>
                )}
              </div>

              <div className="mesas-pagination">
                <span>
                  Página {paginaActual} de {totalPaginas} ({mesasZona.length}{" "}
                  mesas)
                </span>
                <div className="mesas-pagination-btns">
                  <button
                    className="mesas-page-arrow"
                    onClick={() => setPagina((p) => Math.max(1, p - 1))}
                    disabled={paginaActual === 1}
                  >
                    &lt;
                  </button>

                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                    (num) => (
                      <button
                        key={num}
                        className={`mesas-page-number ${
                          paginaActual === num ? "active" : ""
                        }`}
                        onClick={() => setPagina(num)}
                      >
                        {num}
                      </button>
                    )
                  )}

                  <button
                    className="mesas-page-arrow"
                    onClick={() =>
                      setPagina((p) => Math.min(totalPaginas, p + 1))
                    }
                    disabled={paginaActual === totalPaginas}
                  >
                    &gt;
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Modal MESA: crear/editar/ver */}
      {modalAbierto && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1000,
          }}
          onClick={cerrarModal}
        >
          <div
            style={{
              background: "white",
              padding: "24px",
              borderRadius: "8px",
              width: "400px",
              maxWidth: "90%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>
              {modoModal === "crear" && "Nueva Mesa"}
              {modoModal === "editar" && "Editar Mesa"}
              {modoModal === "ver" && "Detalle de Mesa"}
            </h3>

            <form onSubmit={handleGuardar}>
              <div style={{ marginBottom: "12px" }}>
                <label>Número</label>
                <br />
                <input
                  type="text"
                  value={form.numero}
                  onChange={(e) => setForm({ ...form, numero: e.target.value })}
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Zona</label>
                <br />
                <select
                  value={form.zona}
                  onChange={(e) => setForm({ ...form, zona: e.target.value })}
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                >
                  {ZONAS.map((z) => (
                    <option key={z} value={z}>
                      {z}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Capacidad</label>
                <br />
                <input
                  type="number"
                  value={form.capacidad}
                  onChange={(e) =>
                    setForm({ ...form, capacidad: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  required
                  min={1}
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Estado</label>
                <br />
                <select
                  value={form.estado}
                  onChange={(e) => setForm({ ...form, estado: e.target.value })}
                  disabled={modoModal === "ver"}
                  style={{ width: "100%" }}
                >
                  <option value="Libre">Libre</option>
                  <option value="Fuera de Servicio">Fuera de Servicio</option>
                </select>
              </div>

              {errorForm && <p style={{ color: "red" }}>{errorForm}</p>}

              <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
                {modoModal !== "ver" && (
                  <button type="submit" disabled={guardando}>
                    {guardando ? "Guardando..." : "Guardar"}
                  </button>
                )}
                <button type="button" onClick={cerrarModal}>
                  {modoModal === "ver" ? "Cerrar" : "Cancelar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

     {/* Modal de confirmación al liberar un turno */}
      {turnoAConfirmar && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "rgba(58,47,34,0.55)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1100,
          }}
          onClick={cancelarSolicitud}
        >
          <div
            style={{
              background: "#fff",
              borderRadius: "14px",
              padding: "28px 26px",
              width: "360px",
              maxWidth: "90%",
              textAlign: "center",
              boxShadow: "0 10px 30px rgba(58,47,34,0.25)",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              style={{
                width: "52px",
                height: "52px",
                borderRadius: "50%",
                background: "#fdf2f2",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                fontSize: "24px",
              }}
            >
              ⚠️
            </div>

            <h3 style={{ margin: "0 0 8px", color: "#3a2f22", fontSize: "18px" }}>
              Cancelar turno
            </h3>

            <p style={{ color: "#6b5c42", fontSize: "14px", margin: "0 0 22px" }}>
              ¿Seguro que quieres cancelar el turno de{" "}
              <strong>{turnoAConfirmar.cliente_nombre}</strong> a las{" "}
              <strong>{turnoAConfirmar.hora.slice(0, 5)}</strong>?
            </p>

            <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
              <button
                onClick={confirmarLiberarTurno}
                style={{
                  background: "#c9756e",
                  color: "#fff",
                  border: "none",
                  borderRadius: "20px",
                  padding: "10px 24px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Sí, cancelar
              </button>
              <button
                onClick={cancelarSolicitud}
                style={{
                  background: "#f2ede3",
                  color: "#3a2f22",
                  border: "none",
                  borderRadius: "20px",
                  padding: "10px 24px",
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                Volver
              </button>
            </div>
          </div>
        </div>
      )}

      <AdminFooter />
    </>
  );
}