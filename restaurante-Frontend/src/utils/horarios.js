// Genera la lista de horas válidas: 12:00 PM ... 11:30 PM, 12:00 AM
// Se usa tanto en el formulario público como en el panel admin
import { getFechaHoyLocal } from "../utils/fechas";

export function generarHorariosReserva() {
  const horas = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0];
  const opciones = [];

  horas.forEach((h) => {
    const minutos = h === 0 ? [0] : [0, 30]; // 12am solo tiene la opción :00
    minutos.forEach((m) => {
      const hh = String(h).padStart(2, "0");
      const mm = String(m).padStart(2, "0");
      const value = `${hh}:${mm}`;

      const periodo = h === 0 || h < 12 ? "AM" : "PM";
      let hora12 = h % 12;
      if (hora12 === 0) hora12 = 12;
      const label = `${hora12}:${mm} ${periodo}`;

      opciones.push({ value, label });
    });
  });

  return opciones;
}

// Si la fecha elegida es hoy, filtra las horas que ya pasaron
export function filtrarHorariosFuturos(horarios, fecha) {
  const hoy = new Date();
  const fechaHoyStr = getFechaHoyLocal();

  if (fecha !== fechaHoyStr) return horarios;

  const ahoraMinutos = hoy.getHours() * 60 + hoy.getMinutes();

  return horarios.filter((h) => {
    const [hh, mm] = h.value.split(":").map(Number);
    const minutosHora = hh === 0 ? 24 * 60 : hh * 60 + mm; // 00:00 = fin del día
    return minutosHora > ahoraMinutos;
  });
}