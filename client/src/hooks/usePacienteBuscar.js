import { useCallback, useEffect, useState } from "react";
import { obtenerMedicos } from "../api/medicosAPI";
import { obtenerServicios } from "../api/serviciosApi";
import { buscarTurnosDisponibles } from "../api/turnosApi";
import { usePeticion } from "./usePeticion";

const ITEMS_POR_PAGINA = 5;

export function usePacienteBuscar(pacienteId) {
    const [medicos, setMedicos] = useState([]);
    const [servicios, setServicios] = useState([]);
    const [todosLosServicios, setTodosLosServicios] = useState([]);
    const [turnosDisponibles, setTurnosDisponibles] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [cargando, setCargando] = useState(false);
    const [mensaje, setMensaje] = useState("");

    const { ejecutar } = usePeticion();

    const cargarMedicos = useCallback(async () => {
        const data = await ejecutar(() => obtenerMedicos());
        if (data) setMedicos(data);
    }, [ejecutar]);

    useEffect(() => {
        cargarMedicos();
    }, [cargarMedicos]);

    const cargarTodosLosServicios = useCallback(async () => {
        const data = await ejecutar(() => obtenerServicios());
        if (data) setTodosLosServicios(data);
    }, [ejecutar]);

    useEffect(() => {
        cargarTodosLosServicios();
    }, [cargarTodosLosServicios]);

    const cargarServicios = useCallback((tipo) => {
        if (!tipo) {
            setServicios([]);
            return;
        }
        setServicios(todosLosServicios.filter(s => s.tipo === tipo));
    }, [todosLosServicios]);

    const buscarTurnos = useCallback(async (params = {}, page = 1) => {
        setCargando(true);
        setMensaje("");
        try {
            const data = await buscarTurnosDisponibles({
                ...params,
                pacienteId,
                page,
                limit: ITEMS_POR_PAGINA,
            });
            const resultados = data.resultados || [];
            setTurnosDisponibles(resultados);
            setTotalPaginas(data.totalPages || 1);
            setCurrentPage(page);
            setMensaje(resultados.length === 0 ? "No se encontraron turnos disponibles con los filtros seleccionados." : "");
        } finally {
            setCargando(false);
        }
    }, [pacienteId]);

    const cambiarPagina = useCallback((params, page) => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        buscarTurnos(params, page);
    }, [buscarTurnos]);

    return {
        medicos,
        servicios,
        cargarServicios,
        turnosDisponibles,
        currentPage,
        totalPaginas,
        cargando,
        mensaje,
        buscarTurnos,
        cambiarPagina,
    };
}
