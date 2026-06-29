import { useCallback, useEffect, useState } from "react";
import {
    obtenerNotificacionesNoLeidas,
    obtenerNotificacionesLeidas,
    marcarNotificacionComoLeida,
} from "../api/notificacionesApi";

export function useNotificaciones(usuarioId) {
    const [noLeidas, setNoLeidas] = useState([]);
    const [leidas, setLeidas] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargarNotificaciones = useCallback(async () => {
        if (!usuarioId) {
            setCargando(false);
            return;
        }

        try {
            setCargando(true);
            setError("");

            const [noLeidasResponse, leidasResponse] = await Promise.all([
                obtenerNotificacionesNoLeidas(usuarioId),
                obtenerNotificacionesLeidas(usuarioId),
            ]);

            setNoLeidas(noLeidasResponse);
            setLeidas(leidasResponse);
        } catch (e) {
            console.error("Error al cargar notificaciones:", e);
            setError("No se pudieron cargar las notificaciones.");
        } finally {
            setCargando(false);
        }
    }, [usuarioId]);

    useEffect(() => {
        cargarNotificaciones();
    }, [cargarNotificaciones]);

    const marcarComoLeida = async (notificacionId) => {
        try {
            await marcarNotificacionComoLeida(notificacionId);

            setNoLeidas((prev) => {
                const notificacion = prev.find((n) => n._id === notificacionId);

                if (notificacion) {
                    setLeidas((leidasPrev) => [
                        { ...notificacion, leida: true },
                        ...leidasPrev,
                    ]);
                }

                return prev.filter((n) => n._id !== notificacionId);
            });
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