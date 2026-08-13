import React from "react";
import { useNavigate } from "react-router-dom";
import "./usuario.css";

const categorias = [
  {
    nombre: "Platos",
    imagen: "/img/platos1.jpeg",
    ruta: "/menu/platos",
  },
  {
    nombre: "Bebidas y Cocteles",
    imagen: "/img/bebidas.png",
    ruta: "/menu/bebidas",
  },
];

const Menu = () => {
  const navigate = useNavigate();

  return (
    <div className="menu-page">
      <div className="menu-header">
        <span className="eyebrow center">Nuestra Carta.</span>
      </div>

      <div className="menu-container">
        {categorias.map((cat) => (
          <div
            key={cat.nombre}
            className="menu-card"
            onClick={() => navigate(cat.ruta)}
          >
            <img src={cat.imagen} alt={cat.nombre} />
            <div className="menu-overlay">
              <h2>{cat.nombre}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;