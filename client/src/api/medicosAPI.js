import apiClient from "./apiClient";

export const agregarServicio = async (medicoId, servicioId) => {
    const response = await apiClient.post(`/medicos/${medicoId}/servicios`, { servicioId });
    return response.data;
}

export const removerServicio = async (medicoId, servicioId) => {
    const response = await apiClient.delete(`/medicos/${medicoId}/servicios/${servicioId}`, { servicioId: servicioId });
    return response.data;
}