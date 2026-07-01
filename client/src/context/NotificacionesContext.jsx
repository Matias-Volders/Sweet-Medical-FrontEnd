import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";
import { obtenerNotificacionesNoLeidas } from "../api/notificacionesApi";

const NotificacionesContext = createContext();

export function NotificacionesProvider({ children }) {
    const { usuario, estaLogueado } = useAuth();
    const [noLeidas, setNoLeidas] = useState([]);

    const recargarNoLeidas = useCallback(async () => {
        if (!usuario?.id) return;

        try {
            const notifs = await obtenerNotificacionesNoLeidas(usuario.id);
            setNoLeidas(notifs);
        } catch {
            // silencioso: el badge no es crítico
        }
    }, [usuario?.id]);

    useEffect(() => {
        if (!estaLogueado) {
            setNoLeidas([]);
            return;
        }

        recargarNoLeidas();

        const intervalo = setInterval(recargarNoLeidas, 1000);
        return () => clearInterval(intervalo);
    }, [estaLogueado, recargarNoLeidas]);

    const decrementarNoLeidas = useCallback((notificacionId) => {
        setNoLeidas((prev) => prev.filter((n) => n._id !== notificacionId));
    }, []);

    return (
        <NotificacionesContext.Provider value={{
            noLeidas,
            cantidadNoLeidas: noLeidas.length,
            recargarNoLeidas,
            decrementarNoLeidas,
        }}>
            {children}
        </NotificacionesContext.Provider>
    );
}

export const useNotificacionesContext = () => useContext(NotificacionesContext);