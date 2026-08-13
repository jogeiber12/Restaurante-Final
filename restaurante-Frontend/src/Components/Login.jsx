import React, { useState } from "react";
import "./usuario.css";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../services/api"; // ajusta la ruta según dónde tengas Login.jsx

export default function Login() {

  const navigate = useNavigate();

  const [usuario, setUsuario] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const iniciarSesion = async (e) => {
    e.preventDefault();
    setError("");
    setCargando(true);

    try {
      const data = await login(usuario, password);

      // Guardamos el token y el usuario para usarlos después
      localStorage.setItem("token", data.token);
      localStorage.setItem("usuario", data.usuario);

      navigate("/panel");
    } catch (err) {
      setError(err.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="login-container">

      <div className="login-card">

        <img
          src="/img/Logo.png"
          alt="Logo"
          className="logo"
        />

        <h2>Bienvenido</h2>

        <p className="subtitulo">
          Inicia sesión para administrar el restaurante.
        </p>

        <form onSubmit={iniciarSesion}>

          <div className="input-group">
            <label>Usuario</label>
            <input
              type="text"
              placeholder="Ingrese su usuario"
              value={usuario}
              onChange={(e) => setUsuario(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Contraseña</label>
            <input
              type="password"
              placeholder="Ingrese su contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          {error && (
            <p style={{ color: "red", fontSize: "14px" }}>{error}</p>
          )}

          <button type="submit" className="btn-login" disabled={cargando}>
            {cargando ? "Ingresando..." : "Iniciar Sesión"}
          </button>

        </form>

        <div className="login-links">

          <a href="#">¿Olvidaste tu contraseña?</a>

          <Link to="/">
            ← Volver al Inicio
          </Link>

        </div>

      </div>

    </div>
  );
}