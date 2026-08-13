// src/services/api.js

const API_URL = 'http://localhost/restaurante-api/public/api';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function login(usuario, password) {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ usuario, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.mensaje || 'Error al iniciar sesión');
  }

  return data; // { mensaje, token, usuario }
}

// ===== PLATOS =====

export async function getPlatos() {
  const response = await fetch(`${API_URL}/platos`);
  if (!response.ok) throw new Error('Error al obtener platos');
  return response.json();
}

export async function crearPlato(plato) {
  const response = await fetch(`${API_URL}/platos`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
    },
    body: JSON.stringify(plato),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(extraerMensajeError(data, 'Error al crear plato'));
  }

  return response.json();
}

export async function actualizarPlato(id, plato) {
  const response = await fetch(`${API_URL}/platos/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(plato),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(extraerMensajeError(data, 'Error al actualizar plato'));
  }

  return response.json();
}

// Función auxiliar: extrae el primer mensaje de validación de Laravel, si existe
function extraerMensajeError(data, mensajePorDefecto) {
  if (data?.errors) {
    const primerCampo = Object.keys(data.errors)[0];
    return data.errors[primerCampo][0];
  }
  if (data?.message) {
    return data.message;
  }
  return mensajePorDefecto;
}

export async function eliminarPlato(id) {
  const response = await fetch(`${API_URL}/platos/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Error al eliminar plato');
  return response.json();
}

// ===== MESAS =====

export async function getMesas() {
    const response = await fetch(`${API_URL}/mesas`, {
        headers: {
            'Accept': 'application/json',
        },
    });

    if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(extraerMensajeError(data, 'Error al obtener mesas'));
    }

    return response.json();
}

export async function crearMesa(mesa) {
    const response = await fetch(`${API_URL}/mesas`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify(mesa),
    });

    if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
            extraerMensajeError(data, 'Error al crear mesa')
        );
    }

    return response.json();
}

export async function actualizarMesa(id, mesa) {
    const response = await fetch(`${API_URL}/mesas/${id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
        },
        body: JSON.stringify(mesa),
    });

    if (!response.ok) {
        const data = await response.json().catch(() => null);

        throw new Error(
            extraerMensajeError(data, 'Error al actualizar mesa')
        );
    }

    return response.json();
}

export async function eliminarMesa(id) {
    const response = await fetch(`${API_URL}/mesas/${id}`, {
        method: 'DELETE',
        headers: {
            'Accept': 'application/json',
        },
    });

    if (!response.ok) {
        const data = await response.json().catch(() => null);
        throw new Error(
            extraerMensajeError(data, 'Error al eliminar mesa')
        );
    }

    return response.json();
}

// ===== RESERVAS =====

// ===== RESERVAS =====

export async function getReservas() {
  const response = await fetch(`${API_URL}/reservas`);

  if (!response.ok) throw new Error('Error al obtener reservas');

  return response.json();
}

export async function crearReserva(reserva) {
  const response = await fetch(`${API_URL}/reservas`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(reserva),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(
      extraerMensajeError(data, 'Error al crear reserva')
    );
  }

  return response.json();
}

export async function actualizarReserva(id, reserva) {
  const response = await fetch(`${API_URL}/reservas/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders(),
    },
    body: JSON.stringify(reserva),
  });

  if (!response.ok) {
    const data = await response.json().catch(() => null);
    throw new Error(
      extraerMensajeError(data, 'Error al actualizar reserva')
    );
  }

  return response.json();
}

export async function eliminarReserva(id) {
  const response = await fetch(`${API_URL}/reservas/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) throw new Error('Error al eliminar reserva');

  return response.json();
}