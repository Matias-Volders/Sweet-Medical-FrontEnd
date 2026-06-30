import { useCallback, useEffect, useState } from "react";
import {
    cancelarTurnoMedico,
    marcarTurnoRealizado,
    obtenerTurnosMedico,
    proponerCambioFecha,
    responderPropuestaCambio,
} from "../api/turnosApi";
import { obtenerPacientes } from "../api/pacienteApi";
import { obtenerServicios } from "../api/serviciosApi";
import { usePeticion } from "./usePeticion";

const ESTADOS_ACCIONABLES = ["RESERVADO", "CONFIRMADO"];

const esTurnoAccionable = (turno) => {
    return ESTADOS_ACCIONABLES.includes(turno.estado);
};

const obtenerId = (relacion) => {
    if (!relacion) {
        return "";
    }

    return typeof relacion === "object"
        ? relacion._id
        : relacion;
};

export const useMedicoTurnos = (medicoId) => {
    const [turnos, setTurnos] = useState([]);
    const [cargandoAccion, setCargandoAccion] = useState(false);
    const { cargando, error, setError, ejecutar } = usePeticion(true);

    const cargarTurnos = useCallback(async () => {
        const result = await ejecutar(
            async () => {
                if (!medicoId) throw new Error("No se encontró el perfil del médico.");

                const [turnosObtenidos, pacientesObtenidos, serviciosObtenidos] = await Promise.all([
                    obtenerTurnosMedico(medicoId),
                    obtenerPacientes(),
                    obtenerServicios(),
                ]);

                const pacientesPorId = new Map(
                    pacientesObtenidos.map((paciente) => [
                        String(paciente._id),
                        paciente,
                    ])
                );

                const serviciosPorId = new Map(
                    (serviciosObtenidos || []).map((servicio) => [
                        String(servicio._id),
                        servicio,
                    ])
                );

                return (turnosObtenidos || [])
                    .filter(esTurnoAccionable)
                    .map((turno) => ({
                        ...turno,
                        paciente:
                            pacientesPorId.get(
                                String(obtenerId(turno.pacienteId))
                            ) || null,
                        servicio:
                            serviciosPorId.get(
                                String(obtenerId(turno.servicioId))
                            ) || null,
                    }))
                    .sort(
                        (turnoA, turnoB) =>
                            new Date(turnoA.fechaHora).getTime() -
                            new Date(turnoB.fechaHora).getTime()
                    );
            },
            "No se pudieron cargar tus turnos."
        );

        if (result) setTurnos(result);
    }, [medicoId, ejecutar]);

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
            console.error(mensajeError, err);
            setError(err.response?.data?.message || mensajeError);
            return false;
        } finally {
            setCargandoAccion(false);
        }
    }, [cargarTurnos, setError]);

    const cancelarTurno = useCallback(async (turnoId, motivo) => {
        return ejecutarAccion(
            () => cancelarTurnoMedico(turnoId, medicoId, motivo),
            "No se pudo cancelar el turno."
        );
    }, [medicoId, ejecutarAccion]);

    const marcarRealizado = useCallback(async (turnoId) => {
        return ejecutarAccion(
            () => marcarTurnoRealizado(turnoId, medicoId),
            "No se pudo marcar el turno como realizado."
        );
    }, [medicoId, ejecutarAccion]);

    const proponerCambio = useCallback(async (turnoId, nuevaFechaHora) => {
        return ejecutarAccion(
            () => proponerCambioFecha(turnoId, {
                nuevaFechaHora,
                propuestoPor: "MEDICO",
                actorId: medicoId,
            }),
            "No se pudo proponer el cambio de fecha."
        );
    }, [medicoId, ejecutarAccion]);

    const responderCambioFecha = useCallback(async (turnoId, aceptar) => {
        return ejecutarAccion(
            () => responderPropuestaCambio(turnoId, {
                aceptar,
                actorId: medicoId,
            }),
            "No se pudo responder la propuesta de cambio."
        );
    }, [medicoId, ejecutarAccion]);

    return {
        turnos,
        cargando,
        cargandoAccion,
        error,
        recargarTurnos: cargarTurnos,
        cancelarTurno,
        marcarRealizado,
        proponerCambio,
        responderCambioFecha,
    };
};
