import { useCallback, useState } from "react";

export function usePeticion(cargandoInicial = false) {
    const [cargando, setCargando] = useState(cargandoInicial);
    const [error, setError] = useState("");

    const ejecutar = useCallback(async (llamada, mensajeError = "Ocurrió un error.") => {
        try {
            setCargando(true);
            setError("");
            return await llamada();
        } catch (err) {
            setError(err?.response?.data?.message || err?.message || mensajeError);
            return null;
        } finally {
            setCargando(false);
        }
    }, []);

    return { cargando, error, setError, ejecutar };
}
