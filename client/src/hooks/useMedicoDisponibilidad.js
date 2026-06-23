import { useState, useEffect, useCallback } from "react";
import { obtenerServicios } from "../api/serviciosApi";
import {guardarDisponibilidad, obtenerDisponibilidad} from "../api/disponibilidadesApi";

export function useMedicoDisponibilidad(medicoId, agregarToast) {
    const [inputDia, setDia] = useState("");
    const [inputDesde, setDesde] = useState("");
    const [inputHasta, setHasta] = useState("");
    const [inputSede, setSede] = useState("");
    const [inputServicio, setServicio] = useState("");
    const [servicios, setServicios] = useState([]);
    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");
    const [disponibilidades, setDisponibilidades] = useState([]);

    const cargarDisponibilidades = useCallback(async () => {
        if (!medicoId) return;
        const data = await obtenerDisponibilidad(medicoId);
        console.log(data);
        setDisponibilidades(data);
    }, [medicoId]);

    useEffect(() => {
        cargarDisponibilidades().catch(console.error); // para que no se pierda el error si falla la llamada
    }, [cargarDisponibilidades]);

    useEffect(() => {
        obtenerServicios().then(setServicios)
    }, []);

    const handleGuardar = useCallback(async (e) => {
        e.preventDefault();
        setCargando(true);
        setError("");
        try {
            await guardarDisponibilidad({
                medicoId,
                servicioId: inputServicio,
                diaSemana: inputDia,
                horaDesde: inputDesde,
                horaHasta: inputHasta,
            });
            setDia("");
            setDesde("");
            setHasta("");
            setSede("");
            setServicio("");

            agregarToast("Disponibilidad guardada con éxito", "exito");
            await cargarDisponibilidades();
        } catch (err) {
            const mensaje = err.response?.data?.message || "No se pudo guardar la disponibilidad"
            agregarToast(mensaje, "error");
        } finally {
            setCargando(false);
        }
    }, [medicoId, inputDia, inputDesde, inputHasta, inputServicio]);

    return {
        inputDia, setDia,
        inputDesde, setDesde,
        inputHasta, setHasta,
        inputSede, setSede,
        inputServicio, setServicio,
        servicios,
        cargando,
        error,
        handleGuardar,
        disponibilidades,
    }
}