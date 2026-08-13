// Devuelve la fecha de HOY según la hora local del navegador (no UTC)
export function getFechaHoyLocal() {
  const hoy = new Date();
  const year = hoy.getFullYear();
  const month = String(hoy.getMonth() + 1).padStart(2, "0");
  const day = String(hoy.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

// Verifica si dos reservas (mesa + fecha + hora) se solapan,
// asumiendo que cada reserva dura 2 horas
export function seSuperponenReservas(fechaA, horaA, fechaB, horaB) {
  const inicioA = new Date(`${fechaA}T${horaA}`);
  const finA = new Date(inicioA.getTime() + 2 * 60 * 60 * 1000);
  const inicioB = new Date(`${fechaB}T${horaB}`);
  const finB = new Date(inicioB.getTime() + 2 * 60 * 60 * 1000);
  return inicioA < finB && inicioB < finA;
}