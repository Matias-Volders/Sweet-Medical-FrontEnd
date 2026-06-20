import { useCallback, useEffect, useState } from "react";

import { obtenerPacientes } from "../api/pacienteApi";
import {
    obtenerHistorialPacientePorMedico,
} from "../api/turnosApi";

const ESTADOS_FINALIZADOS = ["CANCELADO", "REALIZADO"];

const esTurnoHistorico = (turno) => {
    const fecha = new Date(turno.fechaHora);

    return (
        ESTADOS_FINALIZADOS.includes(turno.estado) ||
        (
            !Number.isNaN(fecha.getTime()) &&
            fecha < new Date()
        )
    );
};

const normalizarTexto = (texto = "") =>
    texto
        .toString()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

export const useMedicoHistorial = (medicoId) => {
    const [busqueda, setBusqueda] = useState("");
    const [pacientes, setPacientes] = useState([]);
    const [resultados, setResultados] = useState([]);
    const [
        pacienteSeleccionado,
        setPacienteSeleccionado,
    ] = useState(null);
    const [historial, setHistorial] = useState([]);

    const [
        cargandoPacientes,
        setCargandoPacientes,
    ] = useState(true);

    const [
        cargandoHistorial,
        setCargandoHistorial,
    ] = useState(false);

    const [error, setError] = useState("");
    const [mensaje, setMensaje] = useState("");

    const cargarPacientes = useCallback(async () => {
        try {
            setCargandoPacientes(true);
            setError("");

            const pacientesObtenidos =
                await obtenerPacientes();

            setPacientes(pacientesObtenidos || []);
        } catch (error) {
            console.error(
                "Error al cargar pacientes:",
                error
            );

            setError(
                "No se pudo cargar la lista de pacientes."
            );
        } finally {
            setCargandoPacientes(false);
        }
    }, []);

    useEffect(() => {
        cargarPacientes();
    }, [cargarPacientes]);

    const buscarPacientes = () => {
        const termino = normalizarTexto(busqueda);

        setError("");
        setHistorial([]);
        setPacienteSeleccionado(null);

        if (!termino) {
            setResultados([]);
            setMensaje(
                "Ingresá un nombre, usuario, correo o DNI."
            );
            return;
        }

        const pacientesEncontrados = pacientes.filter(
            (paciente) => {
                const datos = normalizarTexto(`
                    ${paciente.nombre || ""}
                    ${paciente.dni || ""}
                    ${paciente.usuario || ""}
                    ${paciente.usuarioId?.email || ""}
                `);

                return datos.includes(termino);
            }
        );

        setResultados(pacientesEncontrados);

        setMensaje(
            pacientesEncontrados.length === 0
                ? "No se encontraron pacientes."
                : ""
        );
    };

    const seleccionarPaciente = async (paciente) => {
        if (!medicoId) {
            setError(
                "No se encontró el perfil del médico."
            );
            return;
        }

        try {
            setCargandoHistorial(true);
            setError("");
            setMensaje("");
            setPacienteSeleccionado(paciente);
            setHistorial([]);

            const turnos =
                await obtenerHistorialPacientePorMedico(
                    medicoId,
                    paciente._id
                );

            const historialOrdenado = (turnos || [])
                .filter(esTurnoHistorico)
                .sort(
                    (turnoA, turnoB) =>
                        new Date(turnoB.fechaHora).getTime() -
                        new Date(turnoA.fechaHora).getTime()
                );

            setHistorial(historialOrdenado);
        } catch (error) {
            console.error(
                "Error al cargar el historial:",
                error
            );

            setError(
                error.response?.data?.message ||
                "No se pudo cargar el historial."
            );
        } finally {
            setCargandoHistorial(false);
        }
    };

    return {
        busqueda,
        setBusqueda,
        resultados,
        pacienteSeleccionado,
        historial,
        cargandoPacientes,
        cargandoHistorial,
        error,
        mensaje,
        buscarPacientes,
        seleccionarPaciente,
    };
};