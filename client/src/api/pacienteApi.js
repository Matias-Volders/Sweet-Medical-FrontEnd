import apiClient from "./apiClient";

export const obtenerPacientes = async () => {
    const response = await apiClient.get("/pacientes");

    return response.data;
};