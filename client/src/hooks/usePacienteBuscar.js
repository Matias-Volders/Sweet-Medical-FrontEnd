import { useCallback, useEffect, useState } from "react";
import { obtenerMedicos } from "../api/medicosAPI";
import { buscarTurnosDisponibles } from "../api/turnosApi";
import { usePeticion } from "./usePeticion";

const ITEMS_POR_PAGINA = 5;

export function usePacienteBuscar(pacienteId) {
    const [medicos, setMedicos] = useState([]);
    const [turnosDisponibles, setTurnosDisponibles] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [cargando, setCargando] = useState(false);

    const { ejecutar } = usePeticion();

    const cargarMedicos = useCallback(async () => {
        const data = await ejecutar(() => obtenerMedicos());
        if (data) setMedicos(data);
    }, [ejecutar]);

    useEffect(() => {
        cargarMedicos();
    }, [cargarMedicos]);

    const buscarTurnos = useCallback(async (params = {}, page = 1) => {
        setCargando(true);
        try {
            const data = await buscarTurnosDisponibles({
                ...params,
                pacienteId,
                page,
                limit: ITEMS_POR_PAGINA,
            });
            setTurnosDisponibles(data.resultados || []);
            setTotalPaginas(data.totalPages || 1);
            setCurrentPage(page);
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
        turnosDisponibles,
        currentPage,
        totalPaginas,
        cargando,
        buscarTurnos,
        cambiarPagina,
    };
}
