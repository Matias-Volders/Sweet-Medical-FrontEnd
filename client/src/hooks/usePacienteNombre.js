import { useCallback, useEffect, useState } from "react";
import { obtenerPaciente } from "../api/pacienteApi";
import { usePeticion } from "./usePeticion";

export function usePacienteNombre(pacienteId) {
    const [nombre, setNombre] = useState("");
    const { cargando, ejecutar } = usePeticion();

    const cargarNombre = useCallback(async () => {
        if (!pacienteId) return;
        const data = await ejecutar(() => obtenerPaciente(pacienteId));
        if (data) setNombre(data.nombre || "");
    }, [pacienteId, ejecutar]);

    useEffect(() => {
        cargarNombre();
    }, [cargarNombre]);

    return { nombre, cargando };
}
