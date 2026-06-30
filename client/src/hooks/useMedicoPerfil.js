import { useCallback, useEffect, useState } from "react";
import { obtenerPerfil, modificarPerfil, modificarUsuario } from "../api/perfilAPI";
import { obtenerServicios } from "../api/serviciosApi";
import { useAuth } from "../context/AuthContext";
import { usePeticion } from "./usePeticion";

function useMedicoPerfil(usuario) {
    const { setUsuario } = useAuth();
    const [medico, setMedico] = useState(null);
    const [serviciosDisponibles, setServiciosDisponibles] = useState([]);
    const [guardando, setGuardando] = useState(false);
    const { cargando, error, setError, ejecutar } = usePeticion(true);

    const cargarMedico = useCallback(async () => {
        const result = await ejecutar(
            async () => {
                if (!usuario?.perfilId) throw new Error("No se encontró el perfil.");
                const [data, servicios] = await Promise.all([
                    obtenerPerfil("MEDICO", usuario.perfilId),
                    obtenerServicios(),
                ]);
                return { data, servicios };
            },
            "No se pudieron cargar los datos completos del medico."
        );
        if (result) {
            setMedico(result.data);
            setServiciosDisponibles(result.servicios);
        }
    }, [usuario?.perfilId, ejecutar]);

    useEffect(() => {
        cargarMedico();
    }, [cargarMedico]);

    const handleGuardar = async (form) => {
        setGuardando(true);
        setError("");
        try {
            await modificarPerfil("MEDICO", usuario.perfilId, {
                nombre: form.nombre,
                sedes: [form.sede],
                servicios: form.servicios,
            });
            if (form.email !== usuario.email) {
                await modificarUsuario(usuario.id, { email: form.email });
                const usuarioActualizado = { ...usuario, email: form.email };
                setUsuario(usuarioActualizado);
                localStorage.setItem("usuario", JSON.stringify(usuarioActualizado));
            }
            const actualizado = await obtenerPerfil("MEDICO", usuario.perfilId);
            setMedico(actualizado);
            return true;
        } catch (e) {
            setError(e?.response?.data?.message || "No se pudo guardar el perfil. Intentá de nuevo.");
            return false;
        } finally {
            setGuardando(false);
        }
    };

    return { medico, serviciosDisponibles, cargando, error, guardando, handleGuardar };
}

export default useMedicoPerfil;
