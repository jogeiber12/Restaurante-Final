import { useEffect, useState, useMemo } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./PanelControl.css";
import { getReservas, getMesas } from "../services/api";

const DIAS_SEMANA = [
  "Domingo",
  "Lunes",
  "Martes",
  "Miercoles",
  "Jueves",
  "Viernes",
  "Sabado",
];

const ORDEN_DIAS = [
  "Lunes",
  "Martes",
  "Miercoles",
  "Jueves",
  "Viernes",
  "Sabado",
  "Domingo",
];

// Colores para la dona de zonas (se asignan en orden)
const COLORES_ZONA = ["#c9975f", "#7fa88b", "#9a8bc4", "#d98f8f", "#cfc3a8"];

export default function PanelControl() {
  const [fechaActual, setFechaActual] = useState("");
  const [reservas, setReservas] = useState([]);
  const [mesas, setMesas] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const hoy = new Date();
    setFechaActual(
      hoy.toLocaleDateString("es-PE", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    );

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
      setError("No se pudieron cargar los datos del panel.");
    } finally {
      setCargando(false);
    }
  };

  // ===== Tarjetas resumen =====
  const totalReservas = reservas.length;
  const mesasOcupadas = mesas.filter((m) => m.estado === "Ocupada").length;
  const mesasLibres = mesas.filter((m) => m.estado === "Libre").length;
  const mesasReservadas = mesas.filter((m) => m.estado === "Reserva").length;

  // ===== Reservas por día de la semana (calculado desde datos reales) =====
  const reservasPorDia = useMemo(() => {
    const conteo = {};
    ORDEN_DIAS.forEach((dia) => (conteo[dia] = 0));

    reservas.forEach((r) => {
      if (!r.fecha) return;
      const fechaObj = new Date(r.fecha + "T00:00:00");
      const nombreDia = DIAS_SEMANA[fechaObj.getDay()];
      if (conteo[nombreDia] !== undefined) {
        conteo[nombreDia]++;
      }
    });

    return ORDEN_DIAS.map((dia) => ({ dia, cantidad: conteo[dia] }));
  }, [reservas]);

  const maxReservasDia = Math.max(
    ...reservasPorDia.map((d) => d.cantidad),
    1
  );

  // ===== Mesas por zona (para la dona) =====
  const mesasPorZona = useMemo(() => {
    const zonas = {};
    mesas.forEach((m) => {
      zonas[m.zona] = (zonas[m.zona] || 0) + 1;
    });
    return Object.entries(zonas).map(([zona, cantidad], i) => ({
      zona,
      cantidad,
      color: COLORES_ZONA[i % COLORES_ZONA.length],
    }));
  }, [mesas]);

  const totalMesas = mesas.length;

  // Genera el gradiente cónico para la dona de zonas
  const donutZonaGradient = useMemo(() => {
    if (totalMesas === 0) return "#e5e5e5";
    let acumulado = 0;
    const partes = mesasPorZona.map((z) => {
      const inicio = (acumulado / totalMesas) * 360;
      acumulado += z.cantidad;
      const fin = (acumulado / totalMesas) * 360;
      return `${z.color} ${inicio}deg ${fin}deg`;
    });
    return `conic-gradient(${partes.join(", ")})`;
  }, [mesasPorZona, totalMesas]);

  // ===== Próximas reservas (pendientes o confirmadas, ordenadas por fecha) =====
  const proximasReservas = useMemo(() => {
    return [...reservas]
      .filter((r) => r.estado === "Pendiente" || r.estado === "Confirmada")
      .sort((a, b) => {
        const fa = `${a.fecha} ${a.hora}`;
        const fb = `${b.fecha} ${b.hora}`;
        return fa.localeCompare(fb);
      })
      .slice(0, 5);
  }, [reservas]);

  return (
    <>
      <AdminNavbar />

      <div className="panel">
        {/* HEADER */}
        <div className="header">
          <div>
            <h1>Panel de Administración</h1>
            <p>Gestión general del restaurante</p>
          </div>

          <div className="fecha">{fechaActual}</div>
        </div>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {cargando ? (
          <p>Cargando panel...</p>
        ) : (
          <>
            {/* CARDS */}
            <div
              className="cards"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: "20px",
              }}
            >
              <div className="card">
                <span className="card-icon icon-azul">📅</span>
                <h4>Reservas</h4>
                <strong>{totalReservas}</strong>
              </div>

              <div className="card">
                <span className="card-icon icon-morado">🍽️</span>
                <h4>Ocupadas</h4>
                <strong>{mesasOcupadas}</strong>
              </div>

              <div className="card">
                <span className="card-icon icon-marron">🪑</span>
                <h4>Libres</h4>
                <strong>{mesasLibres}</strong>
              </div>

              <div className="card">
                <span className="card-icon icon-azul">🔖</span>
                <h4>Reservadas</h4>
                <strong>{mesasReservadas}</strong>
              </div>
            </div>

            {/* RESERVAS POR DIA - CENTRADO Y COMO PROTAGONISTA */}
            <div
              style={{
                maxWidth: "700px",
                margin: "40px auto 0",
              }}
            >
              <div className="section-title" style={{ textAlign: "center" }}>
                Reservas por Día de la Semana
              </div>
              <div className="hbar-card">
                {reservasPorDia.map((d) => (
                  <div key={d.dia} className="hbar-row">
                    <span className="hbar-label">{d.dia}</span>
                    <div className="hbar-track">
                      <div
                        className="hbar-fill"
                        style={{
                          width: `${(d.cantidad / maxReservasDia) * 100}%`,
                        }}
                      />
                    </div>
                    <span className="hbar-valor">{d.cantidad}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* DOS WIDGETS: DONA MESAS POR ZONA + PROXIMAS RESERVAS */}
            <div className="charts-row" style={{ marginTop: "60px" }}>
              <div className="chart-block">
                <div className="section-title">Mesas por Zona</div>
                <div className="donut-card">
                  <div className="donut-wrapper">
                    <div
                      className="donut"
                      style={{ backgroundImage: donutZonaGradient }}
                    >
                      <div className="donut-center">
                        <strong>{totalMesas}</strong>
                        <span>mesas</span>
                      </div>
                    </div>
                  </div>

                  <ul className="donut-legend">
                    {mesasPorZona.map((z) => (
                      <li key={z.zona}>
                        <span
                          className="legend-dot"
                          style={{ backgroundColor: z.color }}
                        />
                        <span className="legend-nombre">{z.zona}</span>
                        <span className="legend-cantidad">
                          {totalMesas > 0
                            ? Math.round((z.cantidad / totalMesas) * 100)
                            : 0}
                          %
                        </span>
                      </li>
                    ))}
                    {mesasPorZona.length === 0 && <li>No hay mesas registradas.</li>}
                  </ul>
                </div>
              </div>

              <div className="chart-block">
                <div className="section-title">Próximas Reservas</div>
                <div className="hbar-card">
                  {proximasReservas.length === 0 && (
                    <p>No hay reservas pendientes o confirmadas.</p>
                  )}
                  {proximasReservas.map((r) => (
                    <div
                      key={r.id}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "10px 0",
                        borderBottom: "1px solid #eee",
                      }}
                    >
                      <div>
                        <strong>{r.cliente_nombre}</strong>
                        <div style={{ fontSize: "13px", color: "#777" }}>
                          {r.fecha} - {r.hora} · Mesa {r.mesa?.numero}
                        </div>
                      </div>
                      <span
                        style={{
                          fontSize: "12px",
                          padding: "4px 10px",
                          borderRadius: "999px",
                          background:
                            r.estado === "Confirmada" ? "#e6f7ee" : "#fff4e0",
                          color:
                            r.estado === "Confirmada" ? "#1a7f4e" : "#a5690a",
                        }}
                      >
                        {r.estado}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      <AdminFooter />
    </>
  );
}