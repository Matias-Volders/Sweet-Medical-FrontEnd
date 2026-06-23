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