import { useCallback, useEffect, useState } from "react";
import { obtenerMedico } from "../api/medicosAPI";
import { usePeticion } from "./usePeticion";

export function useMedicoNombre(medicoId) {
    const [nombre, setNombre] = useState("");
    const { cargando, ejecutar } = usePeticion();

    const cargarNombre = useCallback(async () => {
        if (!medicoId) return;
        const data = await ejecutar(() => obtenerMedico(medicoId));
        if (data) setNombre(data.nombre || "");
    }, [medicoId, ejecutar]);

    useEffect(() => {
        cargarNombre();
    }, [cargarNombre]);

    return { nombre, cargando };
}
