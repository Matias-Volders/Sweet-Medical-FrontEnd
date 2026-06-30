import apiClient from "./apiClient";

export const obtenerPacientes = async () => {
    const response = await apiClient.get("/pacientes");
    return response.data;
};

export const obtenerPaciente = async (pacienteId) => {
    const response = await apiClient.get(`/pacientes/${pacienteId}`);
    return response.data;
};