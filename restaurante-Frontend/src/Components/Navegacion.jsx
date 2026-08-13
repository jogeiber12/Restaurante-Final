import React from "react";
import { Link } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Navegacion.css";

export default function Navegacion() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light fixed-top barra-nav">
      <div className="container">

        <Link className="navbar-brand" to="/">
          <img
            src="/img/Logo.png"
            alt="Logo"
            height="90"
          />
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <Link className="nav-link" to="/">Inicio</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/menu">Menu</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/reserva">Reservar</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contacto">Contacto</Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link nav-icon" to="/login">
              <img src="/img/sesion.png" alt="iniciar-sesion" />
              </Link>
            </li>
            
          </ul>
        </div>

      </div>
    </nav>
  );
}