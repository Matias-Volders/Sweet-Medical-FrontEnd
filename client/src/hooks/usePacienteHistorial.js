import { useCallback, useEffect, useState } from "react";
import { obtenerTurnosPaciente } from "../api/turnosApi";

const ESTADOS_FINALIZADOS = ["CANCELADO", "REALIZADO"];

const esTurnoHistorico = (turno) => {
    const fecha = new Date(turno.fechaHora);

    return (
        ESTADOS_FINALIZADOS.includes(turno.estado) ||
        (
            !Number.isNaN(fecha.getTime()) &&
            fecha < new Date()
        )
    );
};

export const usePacienteHistorial = (pacienteId) => {
    const [historial, setHistorial] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargarHistorial = useCallback(async () => {
        if (!pacienteId) {
            setError("No se encontró el perfil del paciente.");
            setCargando(false);
            return;
        }

        try {
            setCargando(true);
            setError("");

            const turnos =
                await obtenerTurnosPaciente(pacienteId);

            const turnosHistoricos = (turnos || [])
                .filter(esTurnoHistorico)
                .sort(
                    (turnoA, turnoB) =>
                        new Date(turnoB.fechaHora).getTime() -
                        new Date(turnoA.fechaHora).getTime()
                );

            setHistorial(turnosHistoricos);
        } catch (error) {
            console.error(
                "Error al cargar el historial del paciente:",
                error
            );

            setError(
                error.response?.data?.message ||
                "No se pudo cargar tu historial."
            );
        } finally {
            setCargando(false);
        }
    }, [pacienteId]);

    useEffect(() => {
        cargarHistorial();
    }, [cargarHistorial]);

    return {
        historial,
        cargando,
        error,
        recargarHistorial: cargarHistorial,
    };
};