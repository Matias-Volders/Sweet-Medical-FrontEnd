import { useCallback, useEffect, useState } from "react";
import {
    obtenerNotificacionesNoLeidas,
    obtenerNotificacionesLeidas,
    marcarNotificacionComoLeida,
} from "../api/notificacionesApi";
import { usePeticion } from "./usePeticion";

export function useNotificaciones(usuarioId) {
    const [noLeidas, setNoLeidas] = useState([]);
    const [leidas, setLeidas] = useState([]);
    const { cargando, error, ejecutar } = usePeticion(true);

    const cargarNotificaciones = useCallback(async () => {
        const result = await ejecutar(
            async () => {
                if (!usuarioId) throw new Error("");
                const [noLeidasData, leidasData] = await Promise.all([
                    obtenerNotificacionesNoLeidas(usuarioId),
                    obtenerNotificacionesLeidas(usuarioId),
                ]);
                return { noLeidasData, leidasData };
            },
            "No se pudieron cargar las notificaciones."
        );

        if (result) {
            setNoLeidas(result.noLeidasData);
            setLeidas(result.leidasData);
        }
    }, [usuarioId, ejecutar]);

    useEffect(() => {
        cargarNotificaciones();
    }, [cargarNotificaciones]);

    const marcarComoLeida = async (notificacionId) => {
        try {
            await marcarNotificacionComoLeida(notificacionId);

            const notificacion = noLeidas.find((n) => n._id === notificacionId);

            setNoLeidas((prev) => prev.filter((n) => n._id !== notificacionId));

            if (notificacion) {
                setLeidas((prev) => [{ ...notificacion, leida: true }, ...prev]);
            }
        } catch (e) {
            console.error("Error al marcar notificación como leída:", e);
        }
    };

    return {
        noLeidas,
        leidas,
        cargando,
        error,
        marcarComoLeida,
    };
}
