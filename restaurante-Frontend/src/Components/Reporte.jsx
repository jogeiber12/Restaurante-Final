import React, { useState, useEffect, useMemo } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Reporte.css";
import { getReservas, getMesas } from "../services/api";
import jsPDF from "jspdf";

export default function Reporte() {
  const [desde, setDesde] = useState("2026-06-01");
  const [hasta, setHasta] = useState("2026-12-31");

  const [reservas, setReservas] = useState([]);
  const [mesas, setMesas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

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
      setError("No se pudieron cargar los datos del reporte.");
    } finally {
      setCargando(false);
    }
  };

  // Filtramos las reservas dentro del rango de fechas elegido
  const reservasFiltradas = useMemo(() => {
    return reservas.filter((r) => r.fecha >= desde && r.fecha <= hasta);
  }, [reservas, desde, hasta]);

  // ===== Resumen general =====
  const totalReservas = reservasFiltradas.length;
  const confirmadas = reservasFiltradas.filter((r) => r.estado === "Confirmada").length;
  const canceladas = reservasFiltradas.filter((r) => r.estado === "Cancelada").length;
  const pendientes = reservasFiltradas.filter((r) => r.estado === "Pendiente").length;

  // ===== Zona con más reservas =====
  const zonaConMasReservas = useMemo(() => {
    const conteo = {};
    reservasFiltradas.forEach((r) => {
      const zona = r.mesa?.zona;
      if (!zona) return;
      conteo[zona] = (conteo[zona] || 0) + 1;
    });
    const entradas = Object.entries(conteo);
    if (entradas.length === 0) return null;
    entradas.sort((a, b) => b[1] - a[1]);
    return { zona: entradas[0][0], cantidad: entradas[0][1] };
  }, [reservasFiltradas]);

  // ===== Mesa más utilizada =====
  const mesaMasUtilizada = useMemo(() => {
    const conteo = {};
    reservasFiltradas.forEach((r) => {
      if (!r.mesa_id) return;
      conteo[r.mesa_id] = (conteo[r.mesa_id] || 0) + 1;
    });
    const entradas = Object.entries(conteo);
    if (entradas.length === 0) return null;
    entradas.sort((a, b) => b[1] - a[1]);
    const [mesaId, cantidad] = entradas[0];
    const mesa = mesas.find((m) => m.id === Number(mesaId));
    return {
      numero: mesa?.numero ?? "-",
      zona: mesa?.zona ?? "-",
      cantidad,
    };
  }, [reservasFiltradas, mesas]);

  // ===== Horario más solicitado (regla: bloque de 2 horas desde la hora reservada) =====
  const horarioMasSolicitado = useMemo(() => {
    const conteo = {};
    reservasFiltradas.forEach((r) => {
      if (!r.hora) return;
      const horaInicio = parseInt(r.hora.split(":")[0], 10);
      conteo[horaInicio] = (conteo[horaInicio] || 0) + 1;
    });
    const entradas = Object.entries(conteo);
    if (entradas.length === 0) return null;
    entradas.sort((a, b) => b[1] - a[1]);
    const [horaInicio, cantidad] = entradas[0];
    const inicio = Number(horaInicio);
    const fin = (inicio + 2) % 24;
    return {
      rango: `${formatearHora(inicio)} - ${formatearHora(fin)}`,
      cantidad,
    };
  }, [reservasFiltradas]);

  function formatearHora(h) {
    const periodo = h >= 12 ? "PM" : "AM";
    let hora12 = h % 12;
    if (hora12 === 0) hora12 = 12;
    return `${String(hora12).padStart(2, "0")}:00 ${periodo}`;
  }

  // ===== Cliente con más reservas =====
  const clienteConMasReservas = useMemo(() => {
    const conteo = {};
    reservasFiltradas.forEach((r) => {
      conteo[r.cliente_nombre] = (conteo[r.cliente_nombre] || 0) + 1;
    });
    const entradas = Object.entries(conteo);
    if (entradas.length === 0) return "-";
    entradas.sort((a, b) => b[1] - a[1]);
    return entradas[0][0];
  }, [reservasFiltradas]);

  // ===== Promedio de personas por reserva =====
  const promedioPersonas = useMemo(() => {
    if (reservasFiltradas.length === 0) return 0;
    const suma = reservasFiltradas.reduce((acc, r) => acc + Number(r.personas || 0), 0);
    return (suma / reservasFiltradas.length).toFixed(1);
  }, [reservasFiltradas]);

  // ===== Exportar a PDF =====
  const handleExportar = () => {
    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(18);
    doc.text("Reporte de Reservas - The Lenua", 14, y);
    y += 8;

    doc.setFontSize(11);
    doc.setTextColor(100);
    doc.text(`Periodo: ${desde} a ${hasta}`, 14, y);
    y += 12;

    doc.setTextColor(0);
    doc.setFontSize(14);
    doc.text("Resumen General", 14, y);
    y += 8;
    doc.setFontSize(11);
    doc.text(`Total de reservas: ${totalReservas}`, 14, y); y += 6;
    doc.text(`Confirmadas: ${confirmadas}`, 14, y); y += 6;
    doc.text(`Canceladas: ${canceladas}`, 14, y); y += 6;
    doc.text(`Pendientes: ${pendientes}`, 14, y); y += 12;

    doc.setFontSize(14);
    doc.text("Zona con Más Reservas", 14, y);
    y += 8;
    doc.setFontSize(11);
    doc.text(
      zonaConMasReservas
        ? `${zonaConMasReservas.zona} (${zonaConMasReservas.cantidad} reservas)`
        : "Sin datos en este periodo",
      14,
      y
    );
    y += 12;

    doc.setFontSize(14);
    doc.text("Mesa Más Utilizada", 14, y);
    y += 8;
    doc.setFontSize(11);
    doc.text(
      mesaMasUtilizada
        ? `Mesa ${mesaMasUtilizada.numero} - ${mesaMasUtilizada.zona} (${mesaMasUtilizada.cantidad} reservas)`
        : "Sin datos en este periodo",
      14,
      y
    );
    y += 12;

    doc.setFontSize(14);
    doc.text("Horario Más Solicitado", 14, y);
    y += 8;
    doc.setFontSize(11);
    doc.text(
      horarioMasSolicitado
        ? `${horarioMasSolicitado.rango} (${horarioMasSolicitado.cantidad} reservas)`
        : "Sin datos en este periodo",
      14,
      y
    );
    y += 12;

    doc.setFontSize(14);
    doc.text("Estadísticas Adicionales", 14, y);
    y += 8;
    doc.setFontSize(11);
    doc.text(`Cliente con más reservas: ${clienteConMasReservas}`, 14, y); y += 6;
    doc.text(`Promedio de personas por reserva: ${promedioPersonas}`, 14, y); y += 6;
    doc.text(`Duración estimada por reserva: 2 horas`, 14, y);

    doc.save(`reporte-reservas-${desde}-a-${hasta}.pdf`);
  };

  return (
    <>
      <AdminNavbar />
      <div className="reporte-page">
        <div className="reporte-container">
          {/* Filtro de fechas */}
          <div className="reporte-fechas-row">
            <div className="reporte-fecha-group">
              <label className="reporte-fecha-label">Desde:</label>
              <input
                type="date"
                value={desde}
                onChange={(e) => setDesde(e.target.value)}
                className="reporte-fecha-input"
              />
            </div>
            <div className="reporte-fecha-group">
              <label className="reporte-fecha-label">Hasta:</label>
              <input
                type="date"
                value={hasta}
                onChange={(e) => setHasta(e.target.value)}
                className="reporte-fecha-input"
              />
            </div>
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {cargando ? (
            <p>Cargando reporte...</p>
          ) : (
            <>
              {/* Resumen general */}
              <section className="reporte-section">
                <h3 className="reporte-section-title">Resumen General</h3>
                <div className="reporte-stats-grid">
                  <StatCard label="Total de reservas" value={totalReservas} />
                  <StatCard
                    label="Reservas confirmadas"
                    value={confirmadas}
                    variant="confirmada"
                  />
                  <StatCard
                    label="Reservas canceladas"
                    value={canceladas}
                    variant="cancelada"
                  />
                  <StatCard
                    label="Reservas pendientes"
                    value={pendientes}
                    variant="pendiente"
                  />
                </div>
              </section>

              {/* Zona y mesa */}
              <div className="reporte-two-col">
                <section className="reporte-section">
                  <h3 className="reporte-section-title">Zona con Más Reservas</h3>
                  <div className="reporte-info-card">
                    {zonaConMasReservas ? (
                      <>
                        <p className="reporte-info-nombre">{zonaConMasReservas.zona}</p>
                        <p className="reporte-info-detalle">
                          Reservas: {zonaConMasReservas.cantidad}
                        </p>
                      </>
                    ) : (
                      <p className="reporte-info-detalle">Sin datos en este periodo</p>
                    )}
                  </div>
                </section>

                <section className="reporte-section">
                  <h3 className="reporte-section-title">Mesa Más Utilizada</h3>
                  <div className="reporte-info-card">
                    {mesaMasUtilizada ? (
                      <>
                        <p className="reporte-info-nombre">Mesa N° {mesaMasUtilizada.numero}</p>
                        <p className="reporte-info-detalle">
                          Total de reservas: {mesaMasUtilizada.cantidad}
                        </p>
                        <p className="reporte-info-detalle">Zona: {mesaMasUtilizada.zona}</p>
                      </>
                    ) : (
                      <p className="reporte-info-detalle">Sin datos en este periodo</p>
                    )}
                  </div>
                </section>
              </div>

              {/* Horario más solicitado */}
              <section className="reporte-section">
                <h3 className="reporte-section-title">Horario Más Solicitado</h3>
                <div className="reporte-info-card reporte-info-centrado">
                  {horarioMasSolicitado ? (
                    <>
                      <p className="reporte-info-nombre">{horarioMasSolicitado.rango}</p>
                      <p className="reporte-info-detalle">
                        Cantidad de reservas: {horarioMasSolicitado.cantidad}
                      </p>
                    </>
                  ) : (
                    <p className="reporte-info-detalle">Sin datos en este periodo</p>
                  )}
                </div>
              </section>

              {/* Estadísticas adicionales */}
              <section className="reporte-section">
                <h3 className="reporte-section-title">Estadísticas Adicionales</h3>
                <ul className="reporte-lista">
                  <li>
                    Cliente con más reservas: <strong>{clienteConMasReservas}</strong>
                  </li>
                  <li>
                    Promedio de personas por reserva: <strong>{promedioPersonas}</strong>
                  </li>
                  <li>
                    Duración estimada por reserva: <strong>2 horas</strong>
                  </li>
                </ul>
              </section>

              <div className="reporte-exportar-row">
                <button className="reporte-btn-exportar" onClick={handleExportar}>
                  Exportar
                </button>
              </div>
            </>
          )}
        </div>
      </div>
      <AdminFooter />
    </>
  );
}

function StatCard({ label, value, variant }) {
  return (
    <div className={`reporte-stat-card ${variant ? `variant-${variant}` : ""}`}>
      <span className="reporte-stat-value">{value}</span>
      <span className="reporte-stat-label">{label}</span>
    </div>
  );
}