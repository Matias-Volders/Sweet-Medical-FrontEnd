import apiClient from "./apiClient";

export const obtenerServicios = async () => {
    const response = await apiClient.get("/servicios");
    return response.data;
}