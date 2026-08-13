import React, { useState, useMemo, useEffect } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Reservas.css";
import { generarHorariosReserva, filtrarHorariosFuturos } from "../utils/horarios";
import {
  getReservas,
  crearReserva,
  actualizarReserva,
  eliminarReserva,
  getMesas,
} from "../services/api";
import { getFechaHoyLocal } from "../utils/fechas";

// Cantidad de reservas que se muestran por página
const RESERVAS_POR_PAGINA = 15;

// Clase CSS según el estado de la reserva
const ESTADO_CLASS = {
  Pendiente: "estado-pendiente",
  Confirmada: "estado-confirmada",
  Cancelada: "estado-cancelada",
};

export default function Reservas() {
  const [reservas, setReservas] = useState([]);
  const [mesas, setMesas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [buscarCliente, setBuscarCliente] = useState("");
  const [buscarEstado, setBuscarEstado] = useState("");
  const [pagina, setPagina] = useState(1);

  // Modal
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoModal, setModoModal] = useState("crear"); // 'crear' | 'editar' | 'ver'
  const [reservaEditando, setReservaEditando] = useState(null);
  const [form, setForm] = useState({
    mesa_id: "",
    cliente_nombre: "",
    cliente_correo: "",
    cliente_telefono: "",
    fecha: "",
    hora: "",
    personas: "",
    estado: "Pendiente",
  });
  const [guardando, setGuardando] = useState(false);
  const [errorForm, setErrorForm] = useState("");

  const horariosBase = useMemo(() => generarHorariosReserva(), []);
 const horariosDisponibles = useMemo(() => {
  if (modoModal === "crear") {
    return filtrarHorariosFuturos(horariosBase, form.fecha);
  }
  return horariosBase; // al editar/ver, mostramos todas para no perder la hora ya asignada
}, [horariosBase, form.fecha, modoModal]);

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setCargando(true);
    setError("");
    try {
      const [reservasData, mesasData] = await Promise.all([
        getReservas(),
        getMesas(),
      ]);
      setReservas(reservasData);
      setMesas(mesasData);
    } catch (err) {
      setError("No se pudieron cargar las reservas. Verifica que el servidor esté corriendo.");
    } finally {
      setCargando(false);
    }
  };

  const totalReservas = reservas.length;
  const pendientes = reservas.filter((r) => r.estado === "Pendiente").length;
  const confirmadas = reservas.filter((r) => r.estado === "Confirmada").length;
  const canceladas = reservas.filter((r) => r.estado === "Cancelada").length;

  const reservasFiltradas = useMemo(() => {
    return reservas.filter((r) => {
      const coincideCliente = r.cliente_nombre
        .toLowerCase()
        .includes(buscarCliente.toLowerCase());
      const coincideEstado = buscarEstado ? r.estado === buscarEstado : true;
      return coincideCliente && coincideEstado;
    });
  }, [reservas, buscarCliente, buscarEstado]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(reservasFiltradas.length / RESERVAS_POR_PAGINA)
  );
  const paginaActual = Math.min(pagina, totalPaginas);

  const reservasPagina = useMemo(() => {
    const inicio = (paginaActual - 1) * RESERVAS_POR_PAGINA;
    return reservasFiltradas.slice(inicio, inicio + RESERVAS_POR_PAGINA);
  }, [reservasFiltradas, paginaActual]);

  const handleBuscarCliente = (valor) => {
    setBuscarCliente(valor);
    setPagina(1);
  };

  const handleBuscarEstado = (valor) => {
    setBuscarEstado(valor);
    setPagina(1);
  };

  // ===== Modal =====

  const handleNuevaReserva = () => {
    setModoModal("crear");
    setReservaEditando(null);
    setForm({
      mesa_id: "",
      cliente_nombre: "",
      cliente_correo: "",
      cliente_telefono: "",
      fecha: "",
      hora: "",
      personas: "",
      estado: "Pendiente",
    });
    setErrorForm("");
    setModalAbierto(true);
  };

  const handleVer = (r) => {
    setModoModal("ver");
    setReservaEditando(r);
    setForm({
      mesa_id: r.mesa_id,
      cliente_nombre: r.cliente_nombre,
      cliente_correo: r.cliente_correo,
      cliente_telefono: r.cliente_telefono,
      fecha: r.fecha,
      hora: r.hora.slice(0, 5),
      personas: r.personas,
      estado: r.estado,
    });
    setModalAbierto(true);
  };

  const handleEditar = (r) => {
    setModoModal("editar");
    setReservaEditando(r);
    setForm({
      mesa_id: r.mesa_id,
      cliente_nombre: r.cliente_nombre,
      cliente_correo: r.cliente_correo,
      cliente_telefono: r.cliente_telefono,
      fecha: r.fecha,
      hora: r.hora.slice(0, 5),
      personas: r.personas,
      estado: r.estado,
    });
    setErrorForm("");
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setReservaEditando(null);
  };

  const handleGuardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setErrorForm("");

    try {
      const payload = {
        mesa_id: Number(form.mesa_id),
        cliente_nombre: form.cliente_nombre,
        cliente_correo: form.cliente_correo,
        cliente_telefono: form.cliente_telefono,
        fecha: form.fecha,
        hora: form.hora,
        personas: Number(form.personas),
        estado: form.estado,
      };

      if (modoModal === "crear") {
        await crearReserva(payload);
      } else if (modoModal === "editar") {
        await actualizarReserva(reservaEditando.id, payload);
      }

      cerrarModal();
      await cargarDatos();
    } catch (err) {
      setErrorForm(err.message);
    } finally {
      setGuardando(false);
    }
  };

  const handleEliminar = async (r) => {
    if (!window.confirm(`¿Seguro que quieres eliminar la reserva de "${r.cliente_nombre}"?`)) {
      return;
    }
    try {
      await eliminarReserva(r.id);
      await cargarDatos();
    } catch (err) {
      alert("No se pudo eliminar: " + err.message);
    }
  };

  return (
    <>
      <AdminNavbar />
      <div className="reservas-page">
        <div className="reservas-container">
          {/* Buscadores */}
          <div className="reservas-search-row">
            <div className="reservas-search-group">
              <label className="reservas-search-label">Cliente:</label>
              <input
                type="text"
                placeholder="Buscar cliente..."
                value={buscarCliente}
                onChange={(e) => handleBuscarCliente(e.target.value)}
                className="reservas-search-input"
              />
            </div>
            <div className="reservas-search-group">
              <label className="reservas-search-label">Estado:</label>
              <select
                value={buscarEstado}
                onChange={(e) => handleBuscarEstado(e.target.value)}
                className="reservas-search-select"
              >
                <option value="">Todos</option>
                <option value="Pendiente">Pendiente</option>
                <option value="Confirmada">Confirmada</option>
                <option value="Cancelada">Cancelada</option>
              </select>
            </div>
            <button
              className="reservas-nueva-btn"
              onClick={handleNuevaReserva}
            >
              + Nueva Reserva
            </button>
          </div>

          {/* Tarjetas resumen */}
          <div className="reservas-cards-row">
            <SummaryCard
              icon="🗓️"
              title="Total Reservas"
              value={totalReservas}
              subtitle="Todas las reservas"
              badgeClass="badge-total"
            />
            <SummaryCard
              icon="🕐"
              title="Pendientes"
              value={pendientes}
              subtitle="Reservas pendientes"
              badgeClass="badge-pendientes"
            />
            <SummaryCard
              icon="✅"
              title="Confirmadas"
              value={confirmadas}
              subtitle="Reservas confirmadas"
              badgeClass="badge-confirmadas"
            />
            <SummaryCard
              icon="⛔"
              title="Canceladas"
              value={canceladas}
              subtitle="Reservas canceladas"
              badgeClass="badge-canceladas"
            />
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {cargando ? (
            <p>Cargando reservas...</p>
          ) : (
            <div className="reservas-table-wrapper">
              <table className="reservas-table">
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Fecha</th>
                    <th>Hora</th>
                    <th>Mesa</th>
                    <th>Personas</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {reservasPagina.map((r) => (
                    <tr key={r.id}>
                      <td>{r.cliente_nombre}</td>
                      <td>{r.fecha}</td>
                      <td>{r.hora}</td>
                      <td>{r.mesa?.numero} ({r.mesa?.zona})</td>
                      <td>{r.personas}</td>
                      <td className={ESTADO_CLASS[r.estado]}>{r.estado}</td>
                      <td>
                        <div className="reservas-acciones">
                          <button
                            className="reservas-icon-btn"
                            title="Ver"
                            onClick={() => handleVer(r)}
                          >
                            👁️
                          </button>
                          <button
                            className="reservas-icon-btn"
                            title="Editar"
                            onClick={() => handleEditar(r)}
                          >
                            ✏️
                          </button>
                          <button
                            className="reservas-icon-btn"
                            title="Eliminar"
                            onClick={() => handleEliminar(r)}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {reservasPagina.length === 0 && (
                    <tr>
                      <td colSpan={7}>No se encontraron reservas.</td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="reservas-pagination">
                <span>
                  Página {paginaActual} de {totalPaginas} ({reservasFiltradas.length}{" "}
                  reservas)
                </span>
                <div className="reservas-pagination-btns">
                  <button
                    className="reservas-page-arrow"
                    onClick={() => setPagina((p) => Math.max(1, p - 1))}
                    disabled={paginaActual === 1}
                  >
                    &lt;
                  </button>

                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                    (num) => (
                      <button
                        key={num}
                        className={`reservas-page-number ${
                          paginaActual === num ? "active" : ""
                        }`}
                        onClick={() => setPagina(num)}
                      >
                        {num}
                      </button>
                    )
                  )}

                  <button
                    className="reservas-page-arrow"
                    onClick={() =>
                      setPagina((p) => Math.min(totalPaginas, p + 1))
                    }
                    disabled={paginaActual === totalPaginas}
                  >
                    &gt;
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modal crear/editar/ver */}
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
              width: "420px",
              maxWidth: "90%",
              maxHeight: "90vh",
              overflowY: "auto",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <h3>
              {modoModal === "crear" && "Nueva Reserva"}
              {modoModal === "editar" && "Editar Reserva"}
              {modoModal === "ver" && "Detalle de Reserva"}
            </h3>

            <form onSubmit={handleGuardar}>
              <div style={{ marginBottom: "12px" }}>
                <label>Nombre del cliente</label>
                <br />
                <input
                  type="text"
                  value={form.cliente_nombre}
                  onChange={(e) =>
                    setForm({ ...form, cliente_nombre: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Correo</label>
                <br />
                <input
                  type="email"
                  value={form.cliente_correo}
                  onChange={(e) =>
                    setForm({ ...form, cliente_correo: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Teléfono</label>
                <br />
                <input
                  type="tel"
                  value={form.cliente_telefono}
                  onChange={(e) =>
                    setForm({ ...form, cliente_telefono: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Fecha</label>
                <br />
                <input
                  type="date"
                  value={form.fecha}
                  onChange={(e) => setForm({ ...form, fecha: e.target.value })}
                  disabled={modoModal === "ver"}
                  min={getFechaHoyLocal()}
                  required
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Hora</label>
                <br />
                <select
                  value={form.hora}
                  onChange={(e) => setForm({ ...form, hora: e.target.value })}
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                  >
                  <option value="">-- Selecciona --</option>
                  {horariosDisponibles.map((h) => (
                  <option key={h.value} value={h.value}>
                    {h.label}
                  </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Personas</label>
                <br />
                <input
                  type="number"
                  min={1}
                  value={form.personas}
                  onChange={(e) =>
                    setForm({ ...form, personas: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Mesa</label>
                <br />
                <select
                  value={form.mesa_id}
                  onChange={(e) =>
                    setForm({ ...form, mesa_id: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                >
                  <option value="">-- Selecciona --</option>
                  {mesas
                    .filter(
                      (m) =>
                      m.estado !== "Fuera de Servicio" || m.id === Number(form.mesa_id)
                    )
                    .map((m) => (
                      <option key={m.id} value={m.id}>
                        Mesa {m.numero} - {m.zona} (cap. {m.capacidad})
                        {m.estado === "Fuera de Servicio" ? " (Fuera de servicio)" : ""}
                      </option>
                    ))}
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Estado</label>
                <br />
                <select
                  value={form.estado}
                  onChange={(e) =>
                    setForm({ ...form, estado: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  style={{ width: "100%" }}
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="Confirmada">Confirmada</option>
                  <option value="Cancelada">Cancelada</option>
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

      <AdminFooter />
    </>
  );
}

function SummaryCard({ icon, title, value, subtitle, badgeClass }) {
  return (
    <div className="reservas-card">
      <div className="reservas-card-title">{title}</div>
      <div className={`reservas-card-badge ${badgeClass}`}>
        <span className="reservas-card-icon">{icon}</span>
        {value}
      </div>
      <div className="reservas-card-subtitle">{subtitle}</div>
    </div>
  );
}