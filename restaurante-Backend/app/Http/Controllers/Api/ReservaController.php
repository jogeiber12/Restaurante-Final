<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Mesa;
use App\Models\Reserva;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ReservaController extends Controller
{
    private array $horasValidas = [12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0];

    public function index()
    {
        return Reserva::with('mesa')->orderBy('fecha')->orderBy('hora')->get();
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'mesa_id' => 'required|exists:mesas,id',
            'cliente_nombre' => 'required|string|max:100',
            'cliente_correo' => 'required|email|max:100',
            'cliente_telefono' => 'required|string|max:20',
            'fecha' => 'required|date',
            'hora' => 'required',
            'personas' => 'required|integer|min:1',
            'estado' => 'sometimes|in:Pendiente,Confirmada,Cancelada',
        ]);

        if (! $this->minutosValidos($data['hora'])) {
            return response()->json(['message' => 'Solo se permiten reservas en horarios de :00 o :30.'], 422);
        }

        if (! $this->horaEnRangoAtencion($data['hora'])) {
            return response()->json(['message' => 'El restaurante solo recibe reservas entre las 12:00 pm y las 12:00 am.'], 422);
        }

        if ($this->esFechaHoraPasada($data['fecha'], $data['hora'])) {
            return response()->json(['message' => 'No puedes reservar en una fecha u hora que ya pasó.'], 422);
        }

        $mesa = Mesa::findOrFail($data['mesa_id']);

        if ($mesa->estado === 'Fuera de Servicio') {
            return response()->json(['message' => 'Esta mesa está fuera de servicio y no se puede reservar.'], 422);
        }

        if ($data['personas'] > $mesa->capacidad) {
            return response()->json([
                'message' => "La mesa seleccionada tiene capacidad para {$mesa->capacidad} personas.",
            ], 422);
        }

        if ($this->mesaOcupadaEnHorario($data['mesa_id'], $data['fecha'], $data['hora'])) {
            return response()->json(['message' => 'La mesa ya está reservada en ese horario. Elige otra hora o mesa.'], 422);
        }

        $esAdmin = (bool) auth('sanctum')->user();

        if (! $esAdmin) {
            $ip = $request->ip();
            $reservasHoy = Reserva::where('ip_address', $ip)
                ->whereDate('created_at', now()->toDateString())
                ->count();

            if ($reservasHoy >= 3) {
                return response()->json(['message' => 'Has alcanzado el límite de 3 reservas por día.'], 422);
            }

            $data['ip_address'] = $ip;
        }

        $data['estado'] = $data['estado'] ?? 'Pendiente';

        return Reserva::create($data);
    }

    public function show(Reserva $reserva)
    {
        return $reserva->load('mesa');
    }

    public function update(Request $request, Reserva $reserva)
    {
        $data = $request->validate([
            'mesa_id' => 'sometimes|required|exists:mesas,id',
            'cliente_nombre' => 'sometimes|required|string|max:100',
            'cliente_correo' => 'sometimes|required|email|max:100',
            'cliente_telefono' => 'sometimes|required|string|max:20',
            'fecha' => 'sometimes|required|date',
            'hora' => 'sometimes|required',
            'personas' => 'sometimes|required|integer|min:1',
            'estado' => 'sometimes|required|in:Pendiente,Confirmada,Cancelada',
        ]);

        $fecha = $data['fecha'] ?? $reserva->fecha;
        $hora = $data['hora'] ?? $reserva->hora;
        $personas = $data['personas'] ?? $reserva->personas;
        $mesaId = $data['mesa_id'] ?? $reserva->mesa_id;

        // Si el usuario solo está cambiando el estado (ej. a Cancelada), no repetimos
        // todas las validaciones de horario/capacidad, solo si tocó fecha/hora/mesa/personas
        $cambioDatosClave = isset($data['fecha']) || isset($data['hora']) || isset($data['mesa_id']) || isset($data['personas']);

        if ($cambioDatosClave) {
            if (! $this->minutosValidos($hora)) {
                return response()->json(['message' => 'Solo se permiten reservas en horarios de :00 o :30.'], 422);
            }

            if (! $this->horaEnRangoAtencion($hora)) {
                return response()->json(['message' => 'El restaurante solo recibe reservas entre las 12:00 pm y las 12:00 am.'], 422);
            }

            if ($this->esFechaHoraPasada($fecha, $hora)) {
                return response()->json(['message' => 'No puedes reservar en una fecha u hora que ya pasó.'], 422);
            }

            $mesa = Mesa::findOrFail($mesaId);

            if ($mesa->estado === 'Fuera de Servicio') {
                return response()->json(['message' => 'Esta mesa está fuera de servicio y no se puede reservar.'], 422);
            }

            if ($personas > $mesa->capacidad) {
                return response()->json([
                    'message' => "La mesa seleccionada tiene capacidad para {$mesa->capacidad} personas.",
                ], 422);
            }

            if ($this->mesaOcupadaEnHorario($mesaId, $fecha, $hora, $reserva->id)) {
                return response()->json(['message' => 'La mesa ya está reservada en ese horario. Elige otra hora o mesa.'], 422);
            }
        }

        $reserva->update($data);

        return $reserva;
    }

    public function destroy(Reserva $reserva)
    {
        $reserva->delete();

        return response()->json(['mensaje' => 'Reserva eliminada']);
    }

    // ===== Helpers =====

    private function minutosValidos(string $hora): bool
    {
        return in_array((int) substr($hora, 3, 2), [0, 30], true);
    }

    private function horaEnRangoAtencion(string $hora): bool
    {
        return in_array((int) substr($hora, 0, 2), $this->horasValidas, true);
    }

    private function esFechaHoraPasada(string $fecha, string $hora): bool
    {
        return Carbon::parse($fecha.' '.$hora)->lessThan(now());
    }

    /**
     * Revisa si la mesa ya tiene una reserva activa (no Cancelada) cuyo
     * bloque de 2 horas se cruza con el bloque de 2 horas solicitado.
     * $ignorarReservaId sirve para que, al editar una reserva, no se compare contra sí misma.
     */
    private function mesaOcupadaEnHorario(int $mesaId, string $fecha, string $hora, ?int $ignorarReservaId = null): bool
    {
        $inicioNueva = Carbon::parse($fecha.' '.$hora);
        $finNueva = $inicioNueva->copy()->addHours(2);

        // Revisamos también el día anterior y siguiente, por si una reserva
        // de las 23:00 o 23:30 se extiende pasada la medianoche
        $fechaBase = Carbon::parse($fecha);

        $query = Reserva::where('mesa_id', $mesaId)
            ->where('estado', '!=', 'Cancelada')
            ->whereBetween('fecha', [
                $fechaBase->copy()->subDay()->toDateString(),
                $fechaBase->copy()->addDay()->toDateString(),
            ]);

        if ($ignorarReservaId) {
            $query->where('id', '!=', $ignorarReservaId);
        }

        foreach ($query->get() as $r) {
            $inicioExistente = Carbon::parse($r->fecha.' '.$r->hora);
            $finExistente = $inicioExistente->copy()->addHours(2);

            if ($inicioNueva->lessThan($finExistente) && $inicioExistente->lessThan($finNueva)) {
                return true;
            }
        }

        return false;
    }
}