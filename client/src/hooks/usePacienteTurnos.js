import { useCallback, useEffect, useState } from "react";
import { cancelarTurnoPaciente, obtenerTurnosPaciente, proponerCambioFecha, responderPropuestaCambio } from "../api/turnosApi";
import { usePeticion } from "./usePeticion";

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
    const [cargandoAccion, setCargandoAccion] = useState(false);
    const { cargando, error, setError, ejecutar } = usePeticion(true);

    const cargarTurnos = useCallback(async () => {
        const turnosObtenidos = await ejecutar(
            async () => {
                if (!pacienteId) throw new Error("No se encontró el perfil del paciente.");
                return obtenerTurnosPaciente(pacienteId);
            },
            "No se pudieron cargar tus turnos."
        );

        if (turnosObtenidos) {
            setTurnos(
                (turnosObtenidos || [])
                    .filter(esTurnoFuturo)
                    .sort(
                        (turnoA, turnoB) =>
                            new Date(turnoA.fechaHora).getTime() -
                            new Date(turnoB.fechaHora).getTime()
                    )
            );
        }
    }, [pacienteId, ejecutar]);

    useEffect(() => {
        cargarTurnos();
    }, [cargarTurnos]);

    const ejecutarAccion = useCallback(async (accion, mensajeError) => {
        try {
            setCargandoAccion(true);
            setError("");
            await accion();
            await cargarTurnos();
            return true;
        } catch (err) {
            setError(err.response?.data?.message || mensajeError);
            return false;
        } finally {
            setCargandoAccion(false);
        }
    }, [cargarTurnos, setError]);

    const cancelarTurno = useCallback(async (turnoId, motivo) => {
        return ejecutarAccion(
            () => cancelarTurnoPaciente(turnoId, pacienteId, motivo),
            "No se pudo cancelar el turno."
        );
    }, [pacienteId, ejecutarAccion]);

    const solicitarCambioFecha = useCallback(async (turnoId, nuevaFechaHora) => {
        return ejecutarAccion(
            () => proponerCambioFecha(turnoId, {
                nuevaFechaHora,
                propuestoPor: "PACIENTE",
                actorId: pacienteId,
            }),
            "No se pudo solicitar el cambio de fecha."
        );
    }, [pacienteId, ejecutarAccion]);

    const responderCambioFecha = useCallback(async (turnoId, aceptar) => {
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
