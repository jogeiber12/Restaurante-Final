import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Navegacion from "./Navegacion";
import "./MenuCarta.css";
import { getPlatos } from "../services/api";

// Ajusta estos nombres si en tu tabla `categorias` están escritos distinto
const ORDEN_CATEGORIAS = [
  "Entradas",
  "Carnes",
  "Pescados y Mariscos",
  "Pastas",
  "Postres",
];

export default function MenuPlatos() {
  const [platos, setPlatos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    cargarPlatos();
  }, []);

  const cargarPlatos = async () => {
    setCargando(true);
    setError("");
    try {
      const data = await getPlatos();
      setPlatos(data);
    } catch (err) {
      setError("No se pudo cargar la carta en este momento.");
    } finally {
      setCargando(false);
    }
  };

  // Solo platos (no bebidas) que no estén agotados
  const disponibles = platos.filter(
    (p) => p.categoria?.tipo === "plato" && p.estado !== "Agotado"
  );

  // Agrupamos por categoría
  const categorias = {};
  disponibles.forEach((p) => {
    const nombreCat = p.categoria?.nombre ?? "Otros";
    if (!categorias[nombreCat]) categorias[nombreCat] = [];
    categorias[nombreCat].push(p);
  });

  // Orden: primero las categorías conocidas, luego el resto alfabéticamente
  const nombresCategorias = Object.keys(categorias).sort((a, b) => {
    const ia = ORDEN_CATEGORIAS.indexOf(a);
    const ib = ORDEN_CATEGORIAS.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });

  return (
    <div className="carta-page">
      <Navegacion />

      <div className="carta-header">
        <Link to="/menu" className="carta-back">
          ⟵
        </Link>
        <span className="carta-titulo">Platos.</span>
      </div>

      <div className="carta-container">
        {error && <p className="carta-error">{error}</p>}

        {cargando ? (
          <p className="carta-cargando">Cargando carta...</p>
        ) : nombresCategorias.length === 0 ? (
          <p className="carta-cargando">
            No hay platos disponibles en este momento.
          </p>
        ) : (
          nombresCategorias.map((nombreCat) => (
            <section key={nombreCat} className="carta-categoria">
              <h2 className="carta-categoria-titulo">
                <span className="carta-adorno">°</span>
                {nombreCat}
                <span className="carta-adorno">°</span>
              </h2>

              <div className="carta-items-grid">
                {categorias[nombreCat].map((item) => (
                  <div key={item.id} className="carta-item">
                    <div className="carta-item-info">
                      <span className="carta-item-nombre">{item.nombre}</span>
                    </div>
                    <span className="carta-item-precio">
                      {Number(item.costo).toFixed(0)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          ))
        )}
      </div>
      </div>
  );
}