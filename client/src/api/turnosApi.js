import apiClient from "./apiClient";

export const obtenerTurnosPaciente = async (pacienteId) => {
    const response = await apiClient.get(
        `/turnos/paciente/${pacienteId}/historial`
    );

    return response.data;
};

export const obtenerTurnosMedico = async (medicoId) => {
    const response = await apiClient.get(
        `/turnos/medico/${medicoId}`
    );

    return response.data;
};

export const obtenerHistorialPacientePorMedico = async (
    medicoId,
    pacienteId
) => {
    const response = await apiClient.get(
        `/turnos/medico/${medicoId}/paciente/${pacienteId}/historial`
    );

    return response.data;
};

export const reservarTurno = async (
    turnoId,
    pacienteId
) => {
    const response = await apiClient.patch(`/turnos/${turnoId}/reservar`, {
        pacienteId,
    });
    return response.data;
};

export const cancelarTurnoPaciente = async (
    turnoId,
    pacienteId,
    motivo
) => {
    const response = await apiClient.patch(
        `/turnos/${turnoId}/cancelar-paciente`,
        {
            pacienteId,
            motivo,
        }
    );

    return response.data;
};

export const cancelarTurnoMedico = async (
    turnoId,
    medicoId,
    motivo
) => {
    const response = await apiClient.patch(
        `/turnos/${turnoId}/cancelar-medico`,
        {
            medicoId,
            motivo,
        }
    );

    return response.data;
};

export const marcarTurnoRealizado = async (
    turnoId,
    medicoId
) => {
    const response = await apiClient.patch(
        `/turnos/${turnoId}/realizado`,
        {
            medicoId,
        }
    );

    return response.data;
};

export const proponerCambioFecha = async (
    turnoId,
    {
        nuevaFechaHora,
        propuestoPor,
        actorId,
    }
) => {
    const response = await apiClient.patch(
        `/turnos/${turnoId}/propuesta-cambio`,
        {
            nuevaFechaHora,
            propuestoPor,
            actorId,
        }
    );

    return response.data;
};

export const buscarTurnosDisponibles = async (params) => {
    const response = await apiClient.get("/turnos/buscar", { params });
    return response.data;
};

export const responderPropuestaCambio = async (
    turnoId,
    {
        aceptar,
        actorId,
    }
) => {
    const response = await apiClient.patch(
        `/turnos/${turnoId}/responder-cambio`,
        {
            aceptar,
            actorId,
        }
    );

    return response.data;
};