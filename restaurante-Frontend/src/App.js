import React from 'react';

// Bootstrap
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

import Navegacion from './Components/Navegacion';
import Footer from './Components/Footer';

import Inicio from './Components/Inicio';
import Menu from './Components/Menu';
import Reserva from './Components/Reserva';
import Contacto from './Components/Contacto';
import Login from './Components/Login';
import PanelControl from './Components/PanelControl';
import Reservas from './Components/Reservas';
import Platos from './Components/Platos';
import Mesas from './Components/Mesas';
import Reporte from './Components/Reporte';
import MenuPlatos from "./Components/MenuPlatos";
import MenuBebidas from "./Components/MenuBebidas";

function Layout() {

  const location = useLocation();

  // Ocultar navegación y footer en estas rutas  location.pathname === "/login" || - recuerda que tengo esto antes
  const ocultarLayout =
      
    location.pathname === "/panel" ||
    location.pathname === "/reservas" ||
    location.pathname === "/platos" ||
    location.pathname === "/mesas" ||
    location.pathname === "/reporte"; 


  return (
    <>
      {!ocultarLayout && <Navegacion />}

      <main style={{ paddingTop: ocultarLayout ? "0" : "114px" }}>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/reserva" element={<Reserva />} />
          <Route path="/contacto" element={<Contacto />} />
          <Route path="/login" element={<Login />} />
          <Route path="/panel" element={<PanelControl />} />
          <Route path="/reservas" element={<Reservas />} />
          <Route path="/platos" element={<Platos />} />
          <Route path="/mesas" element={<Mesas />} />
          <Route path="/reporte" element={<Reporte />} />
          <Route path="/menu/platos" element={<MenuPlatos />} />
          <Route path="/menu/bebidas" element={<MenuBebidas />} />
        </Routes>
      </main>

      {!ocultarLayout && <Footer />}
    </>
  );
}

export default function App() {
  return (
    <Router>
      <Layout />
    </Router>
  );
}
