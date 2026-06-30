import { useCallback, useEffect, useState } from "react";
import { obtenerTurnosPaciente } from "../api/turnosApi";
import { usePeticion } from "./usePeticion";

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
    const { cargando, error, ejecutar } = usePeticion(true);

    const cargarHistorial = useCallback(async () => {
        const turnos = await ejecutar(
            async () => {
                if (!pacienteId) throw new Error("No se encontró el perfil del paciente.");
                return obtenerTurnosPaciente(pacienteId);
            },
            "No se pudo cargar tu historial."
        );

        if (turnos) {
            setHistorial(
                (turnos || [])
                    .filter(esTurnoHistorico)
                    .sort(
                        (turnoA, turnoB) =>
                            new Date(turnoB.fechaHora).getTime() -
                            new Date(turnoA.fechaHora).getTime()
                    )
            );
        }
    }, [pacienteId, ejecutar]);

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
