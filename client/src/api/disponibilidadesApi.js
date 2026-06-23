import apiClient from "./apiClient";

export const guardarDisponibilidad = async (disponibilidad) => {
    const response = await apiClient.post("/disponibilidades", disponibilidad);
    return response.data;
}

export const obtenerDisponibilidad = async (medicoId) => {
    const response = await apiClient.get(`/disponibilidades/medico/${medicoId}`);
    return response.data;
}