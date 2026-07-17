import apiClient from "./apiClient";

export const obtenerMedicos = async () => {
    const response = await apiClient.get("/medicos");
    return response.data;
};

export const obtenerMedico = async (medicoId) => {
    const response = await apiClient.get(`/medicos/${medicoId}`);
    return response.data;
};

export const obtenerMedicosPorServicio = async (servicioId) => {
    const response = await apiClient.get(`/medicos?servicioId=${servicioId}`);
    return response.data;
};

export const agregarServicio = async (medicoId, servicioId) => {
    const response = await apiClient.post(`/medicos/${medicoId}/servicios`, { servicioId });
    return response.data;
}

export const removerServicio = async (medicoId, servicioId) => {
    const response = await apiClient.delete(`/medicos/${medicoId}/servicios/${servicioId}`, { servicioId: servicioId });
    return response.data;
}