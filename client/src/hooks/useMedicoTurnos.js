import { useCallback, useEffect, useState } from "react";
import { obtenerTurnosMedico } from "../api/turnosApi";
import { obtenerPacientes } from "../api/pacienteApi";
import apiClient from "../api/apiClient";

const ESTADOS_FUTUROS = ["RESERVADO", "CONFIRMADO"];

const esTurnoFuturo = (turno) => {
    const fecha = new Date(turno.fechaHora);

    return (
        !Number.isNaN(fecha.getTime()) &&
        fecha >= new Date() &&
        ESTADOS_FUTUROS.includes(turno.estado)
    );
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
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargarTurnos = useCallback(async () => {
        if (!medicoId) {
            setError("No se encontró el perfil del médico.");
            setCargando(false);
            return;
        }

        try {
            setCargando(true);
            setError("");

            const [
                turnosObtenidos,
                pacientesObtenidos,
                serviciosResponse,
            ] = await Promise.all([
                obtenerTurnosMedico(medicoId),
                obtenerPacientes(),
                apiClient.get("/servicios"),
            ]);

            const pacientesPorId = new Map(
                pacientesObtenidos.map((paciente) => [
                    String(paciente._id),
                    paciente,
                ])
            );

            const serviciosPorId = new Map(
                (serviciosResponse.data || []).map((servicio) => [
                    String(servicio._id),
                    servicio,
                ])
            );

            const turnosCompletos = (turnosObtenidos || [])
                .filter(esTurnoFuturo)
                .map((turno) => ({
                    ...turno,

                    paciente:
                        pacientesPorId.get(
                            String(
                                obtenerId(turno.pacienteId)
                            )
                        ) || null,

                    servicio:
                        serviciosPorId.get(
                            String(
                                obtenerId(turno.servicioId)
                            )
                        ) || null,
                }))
                .sort(
                    (turnoA, turnoB) =>
                        new Date(turnoA.fechaHora).getTime() -
                        new Date(turnoB.fechaHora).getTime()
                );

            setTurnos(turnosCompletos);
        } catch (error) {
            console.error(
                "Error al cargar los turnos del médico:",
                error
            );

            setError(
                error.response?.data?.message ||
                "No se pudieron cargar tus turnos."
            );
        } finally {
            setCargando(false);
        }
    }, [medicoId]);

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