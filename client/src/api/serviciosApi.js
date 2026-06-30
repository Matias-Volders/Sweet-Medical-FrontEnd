import apiClient from "./apiClient";

export const obtenerServicios = async () => {
    const response = await apiClient.get("/servicios");
    return response.data;
};

export const obtenerServiciosPorTipo = async (tipo) => {
    const response = await apiClient.get(`/servicios?tipo=${tipo}`);
    return response.data;
};

export const obtenerServiciosDelMedico = async (medicoId) => {
    const response = await apiClient.get(`/medicos/${medicoId}`);
    return response.data.servicios || [];
};