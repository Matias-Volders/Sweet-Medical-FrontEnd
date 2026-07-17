import { useCallback, useEffect, useState } from "react";
import { obtenerServiciosDelMedico, obtenerServicios } from "../api/serviciosApi";
import { agregarServicio, removerServicio } from "../api/medicosAPI";
import { usePeticion } from "./usePeticion";

export function useServiciosMedico(medicoId, agregarToast) {
    const [servicios, setServicios] = useState([]);
    const [catalogo, setCatalogo] = useState([]);
    const [cargandoCatalogo, setCargandoCatalogo] = useState(false);
    const [cargandoAccion, setCargandoAccion] = useState(false);
    const [modalAbierto, setModalAbierto] = useState(false);
    const [servicioSeleccionado, setServicioSeleccionado] = useState("");

    const { cargando, error, setError, ejecutar } = usePeticion(true);

    const cargarServiciosMedico = useCallback(async () => {
        const data = await ejecutar(
            async () => {
                if (!medicoId) throw new Error("No se encontró el perfil médico asociado al usuario.");
                return obtenerServiciosDelMedico(medicoId);
            },
            "No se pudieron cargar los servicios del médico."
        );
        if (data) setServicios(data);
    }, [medicoId, ejecutar]);

    useEffect(() => {
        cargarServiciosMedico();
    }, [cargarServiciosMedico]);

    const abrirModal = useCallback(async () => {
        setModalAbierto(true);
        setServicioSeleccionado("");
        setCatalogo([]);
        setCargandoCatalogo(true);
        try {
            const todos = await obtenerServicios();
            const idsActuales = servicios.map(s => s._id);
            setCatalogo(todos.filter(s => !idsActuales.includes(s._id)));
        } catch {
            setError("No se pudo cargar el catálogo de servicios.");
            setModalAbierto(false);
        } finally {
            setCargandoCatalogo(false);
        }
    }, [servicios, setError]);

    const cerrarModal = useCallback(() => {
        setModalAbierto(false);
    }, []);

    const handleAgregarServicio = useCallback(async () => {
        if (!servicioSeleccionado) return;
        try {
            setCargandoAccion(true);
            await agregarServicio(medicoId, servicioSeleccionado);
            await cargarServiciosMedico();
            setModalAbierto(false);
            agregarToast("Servicio agregado con éxito", "exito");
        } catch {
            agregarToast("No se pudo agregar el servicio", "error");
        } finally {
            setCargandoAccion(false);
        }
    }, [medicoId, servicioSeleccionado, cargarServiciosMedico, agregarToast]);

    const handleRemoverServicio = useCallback(async (servicioId) => {
        try {
            setCargandoAccion(true);
            await removerServicio(medicoId, servicioId);
            await cargarServiciosMedico();
            agregarToast("Servicio removido con éxito", "exito");
        } catch {
            agregarToast("No se pudo remover el servicio", "error");
        } finally {
            setCargandoAccion(false);
        }
    }, [medicoId, cargarServiciosMedico, agregarToast]);

    return {
        servicios,
        catalogo,
        cargando,
        cargandoCatalogo,
        cargandoAccion,
        error,
        modalAbierto,
        servicioSeleccionado,
        setServicioSeleccionado,
        abrirModal,
        cerrarModal,
        handleAgregarServicio,
        handleRemoverServicio,
    };
}
