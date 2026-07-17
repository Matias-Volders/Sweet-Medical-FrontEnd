import apiClient from "./apiClient";

export const obtenerPerfil = async (rol, perfilId) => {
    const ruta = rol === "MEDICO" ? `/medicos/${perfilId}` : `/pacientes/${perfilId}`;
    const response = await apiClient.get(ruta);
    return response.data;
};

export const modificarPerfil = async (rol, perfilId, datos) => {
    const ruta = rol === "MEDICO" ? `/medicos/${perfilId}` : `/pacientes/${perfilId}`;
    const response = await apiClient.patch(ruta, datos);
    return response.data;
}

export const modificarUsuario = async (perfilId, datos) => {
    const response = await apiClient.patch(`/usuarios/${perfilId}`, datos);
    return response.data;
};

