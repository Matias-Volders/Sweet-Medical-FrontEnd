import { useCallback, useEffect, useState } from "react";
import {cancelarTurnoPaciente, obtenerTurnosPaciente, proponerCambioFecha, responderPropuestaCambio,} from "../api/turnosApi";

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
    const [cargandoAccion, setCargandoAccion] = useState(false);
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

    const ejecutarAccion = useCallback(async (
        accion,
        mensajeError
    ) => {
        try {
            setCargandoAccion(true);
            setError("");

            await accion();
            await cargarTurnos();

            return true;
        } catch (error) {
            console.error(mensajeError, error);

            setError(
                error.response?.data?.message ||
                mensajeError
            );

            return false;
        } finally {
            setCargandoAccion(false);
        }
    }, [cargarTurnos]);

    const cancelarTurno = useCallback(async (
        turnoId,
        motivo
    ) => {
        return ejecutarAccion(
            () => cancelarTurnoPaciente(turnoId, pacienteId, motivo),
            "No se pudo cancelar el turno."
        );
    }, [pacienteId, ejecutarAccion]);

    const solicitarCambioFecha = useCallback(async (
        turnoId,
        nuevaFechaHora
    ) => {
        return ejecutarAccion(
            () => proponerCambioFecha(turnoId, {
                nuevaFechaHora,
                propuestoPor: "PACIENTE",
                actorId: pacienteId,
            }),
            "No se pudo solicitar el cambio de fecha."
        );
    }, [pacienteId, ejecutarAccion]);

    const responderCambioFecha = useCallback(async (
        turnoId,
        aceptar
    ) => {
        return ejecutarAccion(
            () => responderPropuestaCambio(turnoId, {
                aceptar,
                actorId: pacienteId,
            }),
            "No se pudo responder la propuesta de cambio."
        );
    }, [pacienteId, ejecutarAccion]);

    return {
        turnos,
        cargando,
        cargandoAccion,
        error,
        recargarTurnos: cargarTurnos,
        cancelarTurno,
        solicitarCambioFecha,
        responderCambioFecha,
    };
};