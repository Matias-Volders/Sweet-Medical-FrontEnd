import apiClient from "./apiClient";

export const obtenerServicios = async () => {
    const response = await apiClient.get("/servicios");
    return response.data;
}

export const obtenerServiciosDelMedico = async (medicoId) => {
    const response = await apiClient.get(`/medicos/${medicoId}`);
    return response.data.servicios || [];
}