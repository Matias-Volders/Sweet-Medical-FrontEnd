import { useCallback, useEffect, useState } from "react";
import { obtenerServiciosPorTipo } from "../api/serviciosApi";
import { obtenerMedicosPorServicio } from "../api/medicosAPI";
import { usePeticion } from "./usePeticion";

export function useServiciosPaciente() {
    const [especialidades, setEspecialidades] = useState([]);
    const [practicas, setPracticas] = useState([]);
    const [medicoPorServicio, setMedicoPorServicio] = useState({});
    const { cargando, error, ejecutar } = usePeticion(true);

    const cargarServicios = useCallback(async () => {
        const result = await ejecutar(
            async () => {
                const [especialidadesData, practicasData] = await Promise.all([
                    obtenerServiciosPorTipo("ESPECIALIDAD"),
                    obtenerServiciosPorTipo("PRACTICA"),
                ]);
                return { especialidadesData, practicasData };
            },
            "No se pudieron cargar los servicios."
        );

        if (result) {
            setEspecialidades(result.especialidadesData);
            setPracticas(result.practicasData);
        }
    }, [ejecutar]);

    useEffect(() => {
        cargarServicios();
    }, [cargarServicios]);

    const cargarMedicosPorServicio = useCallback(async () => {
        const servicios = [...especialidades, ...practicas];
        if (servicios.length === 0) return;

        const resultados = await Promise.allSettled(
            servicios.map(s => obtenerMedicosPorServicio(s._id))
        );

        const mapa = {};
        servicios.forEach((s, i) => {
            if (resultados[i].status === "fulfilled") {
                mapa[s._id] = resultados[i].value;
            }
        });
        setMedicoPorServicio(mapa);
    }, [especialidades, practicas]);

    useEffect(() => {
        cargarMedicosPorServicio();
    }, [cargarMedicosPorServicio]);

    return { especialidades, practicas, medicoPorServicio, cargando, error };
}
