import apiClient from "./apiClient";

export const guardarDisponibilidad = async (disponibilidad) => {
    const response = await apiClient.post("/disponibilidades", disponibilidad);
    return response.data;
}

export const obtenerDisponibilidad = async (medicoId) => {
    const response = await apiClient.get(`/disponibilidades/medico/${medicoId}`);
    return response.data;
}

export const actualizarDisponibilidad = async (disponibilidadId, disponibilidad) => {
    const response = await apiClient.patch(`/disponibilidades/${disponibilidadId}`, disponibilidad);
    return response.data;
};

export const eliminarDisponibilidad = async (disponibilidadId) => {
    const response = await apiClient.delete(`/disponibilidades/${disponibilidadId}`);
    return response.data;
};