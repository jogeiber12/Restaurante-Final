import React, { useState, useMemo, useEffect } from "react";
import AdminNavbar from "./AdminNavbar";
import AdminFooter from "./AdminFooter";
import "./Platos.css";
import {
  getPlatos,
  crearPlato,
  actualizarPlato,
  eliminarPlato,
} from "../services/api";

const API_URL = "http://localhost/restaurante-api/public/api";

// Cantidad de items que se muestran por página
const ITEMS_POR_PAGINA = 15;

const ESTADO_CLASS = {
  Disponible: "estado-disponible",
  Agotado: "estado-agotado",
};

export default function Platos() {
  const [items, setItems] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");

  const [buscar, setBuscar] = useState("");
  const [pagina, setPagina] = useState(1);

  // Modal de crear/editar
  const [modalAbierto, setModalAbierto] = useState(false);
  const [modoModal, setModoModal] = useState("crear"); // 'crear' | 'editar' | 'ver'
  const [tipoNuevo, setTipoNuevo] = useState("plato"); // 'plato' | 'bebida', solo aplica al crear
  const [itemEditando, setItemEditando] = useState(null);
  const [form, setForm] = useState({
    categoria_id: "",
    nombre: "",
    costo: "",
    estado: "Disponible",
  });
  const [guardando, setGuardando] = useState(false);
  const [errorForm, setErrorForm] = useState("");

  // Cargar platos y categorías al montar el componente
  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    setCargando(true);
    setError("");
    try {
      const [platosData, categoriasRes] = await Promise.all([
        getPlatos(),
        fetch(`${API_URL}/categorias`).then((r) => r.json()),
      ]);
      setItems(platosData);
      setCategorias(categoriasRes);
    } catch (err) {
      setError("No se pudieron cargar los platos. Verifica que el servidor esté corriendo.");
    } finally {
      setCargando(false);
    }
  };

  const itemsFiltrados = useMemo(() => {
    return items.filter((p) =>
      p.nombre.toLowerCase().includes(buscar.toLowerCase())
    );
  }, [items, buscar]);

  const totalPaginas = Math.max(
    1,
    Math.ceil(itemsFiltrados.length / ITEMS_POR_PAGINA)
  );
  const paginaActual = Math.min(pagina, totalPaginas);

  const itemsPagina = useMemo(() => {
    const inicio = (paginaActual - 1) * ITEMS_POR_PAGINA;
    return itemsFiltrados.slice(inicio, inicio + ITEMS_POR_PAGINA);
  }, [itemsFiltrados, paginaActual]);

  const handleBuscar = (valor) => {
    setBuscar(valor);
    setPagina(1);
  };

  // ===== Modal: abrir en distintos modos =====

  const abrirModalNuevo = (tipo) => {
    setTipoNuevo(tipo); // 'plato' o 'bebida'
    setModoModal("crear");
    setItemEditando(null);
    setForm({ categoria_id: "", nombre: "", costo: "", estado: "Disponible" });
    setErrorForm("");
    setModalAbierto(true);
  };

  const handleVer = (item) => {
    setModoModal("ver");
    setItemEditando(item);
    setForm({
      categoria_id: item.categoria_id,
      nombre: item.nombre,
      costo: item.costo,
      estado: item.estado,
    });
    setModalAbierto(true);
  };

  const handleEditar = (item) => {
    setModoModal("editar");
    setItemEditando(item);
    setForm({
      categoria_id: item.categoria_id,
      nombre: item.nombre,
      costo: item.costo,
      estado: item.estado,
    });
    setErrorForm("");
    setModalAbierto(true);
  };

  const cerrarModal = () => {
    setModalAbierto(false);
    setItemEditando(null);
  };

  // ===== Guardar (crear o editar) =====

  const handleGuardar = async (e) => {
    e.preventDefault();
    setGuardando(true);
    setErrorForm("");

    try {
      const payload = {
        categoria_id: Number(form.categoria_id),
        nombre: form.nombre,
        costo: Number(form.costo),
        estado: form.estado,
      };

      if (modoModal === "crear") {
        await crearPlato(payload);
      } else if (modoModal === "editar") {
        await actualizarPlato(itemEditando.id, payload);
      }

      cerrarModal();
      await cargarDatos();
    } catch (err) {
      setErrorForm(err.message);
    } finally {
      setGuardando(false);
    }
  };

  // ===== Eliminar =====

  const handleEliminar = async (item) => {
    if (!window.confirm(`¿Seguro que quieres eliminar "${item.nombre}"?`)) {
      return;
    }
    try {
      await eliminarPlato(item.id);
      await cargarDatos();
    } catch (err) {
      alert("No se pudo eliminar: " + err.message);
    }
  };

  // Filtra las categorías del select según si estamos creando un plato o una bebida
  const categoriasParaSelect =
    modoModal === "crear"
      ? categorias.filter((c) => c.tipo === (tipoNuevo === "plato" ? "plato" : "bebida"))
      : categorias;

  return (
    <>
      <AdminNavbar />
      <div className="platos-page">
        <div className="platos-container">
          <div className="platos-top-row">
            <div className="platos-search-group">
              <label className="platos-search-label">Plato/Bebida:</label>
              <input
                type="text"
                placeholder="Buscar por nombre..."
                value={buscar}
                onChange={(e) => handleBuscar(e.target.value)}
                className="platos-search-input"
              />
            </div>

            <div className="platos-top-buttons">
              <button
                className="platos-btn-primary"
                onClick={() => abrirModalNuevo("plato")}
              >
                + Nuevo Plato
              </button>
              <button
                className="platos-btn-primary"
                onClick={() => abrirModalNuevo("bebida")}
              >
                + Nueva Bebida
              </button>
            </div>
          </div>

          {error && <p style={{ color: "red" }}>{error}</p>}

          {cargando ? (
            <p>Cargando platos...</p>
          ) : (
            <div className="platos-table-wrapper">
              <table className="platos-table">
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Categoria</th>
                    <th>Costo</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {itemsPagina.map((item) => (
                    <tr key={item.id}>
                      <td>{item.nombre}</td>
                      <td>{item.categoria?.nombre}</td>
                      <td>{item.costo}</td>
                      <td className={ESTADO_CLASS[item.estado]}>{item.estado}</td>
                      <td>
                        <div className="platos-acciones">
                          <button
                            className="platos-icon-btn"
                            title="Ver"
                            onClick={() => handleVer(item)}
                          >
                            👁️
                          </button>
                          <button
                            className="platos-icon-btn"
                            title="Editar"
                            onClick={() => handleEditar(item)}
                          >
                            ✏️
                          </button>
                          <button
                            className="platos-icon-btn"
                            title="Eliminar"
                            onClick={() => handleEliminar(item)}
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {itemsPagina.length === 0 && (
                    <tr>
                      <td colSpan={5}>No se encontraron resultados.</td>
                    </tr>
                  )}
                </tbody>
              </table>

              <div className="platos-pagination">
                <span>
                  Página {paginaActual} de {totalPaginas} ({itemsFiltrados.length}{" "}
                  resultados)
                </span>
                <div className="platos-pagination-btns">
                  <button
                    className="platos-page-arrow"
                    onClick={() => setPagina((p) => Math.max(1, p - 1))}
                    disabled={paginaActual === 1}
                  >
                    &lt;
                  </button>

                  {Array.from({ length: totalPaginas }, (_, i) => i + 1).map(
                    (num) => (
                      <button
                        key={num}
                        className={`platos-page-number ${
                          paginaActual === num ? "active" : ""
                        }`}
                        onClick={() => setPagina(num)}
                      >
                        {num}
                      </button>
                    )
                  )}

                  <button
                    className="platos-page-arrow"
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

      {/* Modal simple para crear/editar/ver */}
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
              {modoModal === "crear" && `Nuevo ${tipoNuevo === "plato" ? "Plato" : "Bebida"}`}
              {modoModal === "editar" && "Editar"}
              {modoModal === "ver" && "Detalle"}
            </h3>

            <form onSubmit={handleGuardar}>
              <div style={{ marginBottom: "12px" }}>
                <label>Nombre</label>
                <br />
                <input
                  type="text"
                  value={form.nombre}
                  onChange={(e) => setForm({ ...form, nombre: e.target.value })}
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                />
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Categoría</label>
                <br />
                <select
                  value={form.categoria_id}
                  onChange={(e) =>
                    setForm({ ...form, categoria_id: e.target.value })
                  }
                  disabled={modoModal === "ver"}
                  required
                  style={{ width: "100%" }}
                >
                  <option value="">-- Selecciona --</option>
                  {categoriasParaSelect.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.nombre}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: "12px" }}>
                <label>Costo</label>
                <br />
                <input
                  type="number"
                  step="0.01"
                  value={form.costo}
                  onChange={(e) => setForm({ ...form, costo: e.target.value })}
                  disabled={modoModal === "ver"}
                  required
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
                  <option value="Disponible">Disponible</option>
                  <option value="Agotado">Agotado</option>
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