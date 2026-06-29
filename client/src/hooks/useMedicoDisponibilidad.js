import { useState, useEffect, useCallback } from "react";
import { obtenerServiciosDelMedico } from "../api/serviciosApi";
import {guardarDisponibilidad, obtenerDisponibilidad, actualizarDisponibilidad, eliminarDisponibilidad} from "../api/disponibilidadesApi";

const estadoInicialFormulario = {
    dia: "",
    desde: "",
    hasta: "",
    servicio: "",
    sede: ""
};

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
    const [disponibilidadEditandoId, setDisponibilidadEditandoId] = useState(null)

    const limpiarFormulario = useCallback(() => {
        setDia(estadoInicialFormulario.dia);
        setDesde(estadoInicialFormulario.desde);
        setHasta(estadoInicialFormulario.hasta);
        setServicio(estadoInicialFormulario.servicio);
        setSede(estadoInicialFormulario.sede)
        setDisponibilidadEditandoId(null);
    }, []);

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
        if (!medicoId) return;
        obtenerServiciosDelMedico(medicoId).then(setServicios);
    }, [medicoId]);

    const handleGuardar = useCallback(async (e) => {
        e.preventDefault();
        setCargando(true);
        setError("");

        const disponibilidad = {
            medicoId,
            servicioId: inputServicio,
            diaSemana: inputDia,
            horaDesde: inputDesde,
            horaHasta: inputHasta,
            sede: inputSede
        }

        try {
            if (disponibilidadEditandoId) {
                await actualizarDisponibilidad(
                    disponibilidadEditandoId,
                    disponibilidad
                );
                agregarToast("Disponibilidad actualizada con éxito", "exito");
            } else {
                await guardarDisponibilidad(disponibilidad);
                agregarToast("Disponibilidad guardada con éxito", "exito");
            }

            limpiarFormulario();
            await cargarDisponibilidades();
            return true;
        } catch (err) {
            const mensaje = err.response?.data?.message || "No se pudo guardar la disponibilidad"
            setError(mensaje);
            agregarToast(mensaje, "error");
            return false;
        } finally {
            setCargando(false);
        }
    }, [
        medicoId,
        inputDia,
        inputDesde,
        inputHasta,
        inputServicio,
        inputSede,
        disponibilidadEditandoId,
        limpiarFormulario,
        cargarDisponibilidades,
        agregarToast,
    ]);

    const iniciarEdicion = useCallback((disponibilidad) => {
        setDisponibilidadEditandoId(disponibilidad._id);
        setDia(disponibilidad.diaSemana || "");
        setDesde(disponibilidad.horaDesde || "");
        setHasta(disponibilidad.horaHasta || "");
        setServicio(disponibilidad.servicioId?._id || disponibilidad.servicioId || "");
        setSede(disponibilidad.sede || "");
    }, []);

    const cancelarEdicion = useCallback(() => {
        limpiarFormulario();
    }, [limpiarFormulario]);

    const handleEliminar = useCallback(async (disponibilidadId) => {
        const confirma = window.confirm(
            "¿Seguro que querés eliminar esta disponibilidad?"
        );

        if (!confirma) return;

        setCargando(true);
        setError("");

        try {
            await eliminarDisponibilidad(disponibilidadId);
            agregarToast("Disponibilidad eliminada con éxito", "exito");

            if (disponibilidadEditandoId === disponibilidadId) {
                limpiarFormulario();
            }

            await cargarDisponibilidades();
        } catch (err) {
            const mensaje =
                err.response?.data?.message ||
                "No se pudo eliminar la disponibilidad";

            setError(mensaje);
            agregarToast(mensaje, "error");
        } finally {
            setCargando(false);
        }
    }, [
        agregarToast,
        cargarDisponibilidades,
        disponibilidadEditandoId,
        limpiarFormulario,
    ]);

    return {
        inputDia, setDia,
        inputDesde, setDesde,
        inputHasta, setHasta,
        inputServicio, setServicio,
        inputSede, setSede,
        servicios,
        cargando,
        error,
        handleGuardar,
        disponibilidades,
        disponibilidadEditandoId,
        iniciarEdicion,
        cancelarEdicion,
        handleEliminar,
    };
}