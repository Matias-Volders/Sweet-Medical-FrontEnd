import apiClient from "./apiClient";

export const obtenerNotificacionesNoLeidas = async (usuarioId) => {
    const response = await apiClient.get(`/notificaciones/usuario/${usuarioId}/no-leidas`);
    return response.data;
};

export const obtenerNotificacionesLeidas = async (usuarioId) => {
    const response = await apiClient.get(`/notificaciones/usuario/${usuarioId}/leidas`);
    return response.data;
};

export const marcarNotificacionComoLeida = async (notificacionId) => {
    const response = await apiClient.patch(`/notificaciones/${notificacionId}/leida`);
    return response.data;
};