import { useCallback, useEffect, useState } from "react";
import { obtenerTurnosPaciente } from "../api/turnosApi";

const ESTADOS_FUTUROS = ["RESERVADO", "CONFIRMADO"];

const esTurnoFuturo = (turno) => {
    const fecha = new Date(turno.fechaHora);

    return (
        !Number.isNaN(fecha.getTime()) &&
        fecha >= new Date() &&
        ESTADOS_FUTUROS.includes(turno.estado)
    );
};

export const usePacienteTurnos = (pacienteId) => {
    const [turnos, setTurnos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargarTurnos = useCallback(async () => {
        if (!pacienteId) {
            setError("No se encontró el perfil del paciente.");
            setCargando(false);
            return;
        }

        try {
            setCargando(true);
            setError("");

            const turnosObtenidos =
                await obtenerTurnosPaciente(pacienteId);

            const turnosFuturos = (turnosObtenidos || [])
                .filter(esTurnoFuturo)
                .sort(
                    (turnoA, turnoB) =>
                        new Date(turnoA.fechaHora).getTime() -
                        new Date(turnoB.fechaHora).getTime()
                );

            setTurnos(turnosFuturos);
        } catch (error) {
            console.error(
                "Error al cargar los turnos del paciente:",
                error
            );

            setError(
                error.response?.data?.message ||
                "No se pudieron cargar tus turnos."
            );
        } finally {
            setCargando(false);
        }
    }, [pacienteId]);

    useEffect(() => {
        cargarTurnos();
    }, [cargarTurnos]);

    return {
        turnos,
        cargando,
        error,
        recargarTurnos: cargarTurnos,
    };
};