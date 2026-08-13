import { Link } from "react-router-dom";
import "./AdminNavbar.css";

export default function AdminNavbar() {
  return (
    <nav className="admin-navbar">

      <h2 className="admin-logo">Admin.</h2>

      <ul>
        <li><Link to="/panel">P. Control</Link></li>
        <li><Link to="/reservas">Reservas</Link></li>
        <li><Link to="/platos">Platos</Link></li>
        <li><Link to="/mesas">Mesa</Link></li>
        <li><Link to="/reporte">Reporte</Link></li>
      </ul>

    </nav>
  );
}