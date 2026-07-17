import { useCallback, useEffect, useState } from "react";
import { obtenerPerfil, modificarPerfil, modificarUsuario } from "../api/perfilAPI";
import { useAuth } from "../context/AuthContext";
import { usePeticion } from "./usePeticion";

function usePacientePerfil(usuario) {
    const { setUsuario } = useAuth();
    const [paciente, setPaciente] = useState(null);
    const [guardando, setGuardando] = useState(false);
    const { cargando, error, setError, ejecutar } = usePeticion(true);

    const cargarPaciente = useCallback(async () => {
        const data = await ejecutar(
            async () => {
                if (!usuario?.perfilId) throw new Error("No se encontró el perfil.");
                return obtenerPerfil("PACIENTE", usuario.perfilId);
            },
            "No se pudieron cargar los datos completos del paciente."
        );
        if (data) setPaciente(data);
    }, [usuario?.perfilId, ejecutar]);

    useEffect(() => {
        cargarPaciente();
    }, [cargarPaciente]);

    const handleGuardar = async (form) => {
        setGuardando(true);
        setError("");
        try {
            await modificarPerfil("PACIENTE", usuario.perfilId, { nombre: form.nombre, dni: form.dni });
            if (form.email !== usuario.email) {
                await modificarUsuario(usuario.id, { email: form.email });
                const usuarioActualizado = { ...usuario, email: form.email };
                setUsuario(usuarioActualizado);
                localStorage.setItem("usuario", JSON.stringify(usuarioActualizado));
            }
            const actualizado = await obtenerPerfil("PACIENTE", usuario.perfilId);
            setPaciente(actualizado);
            return true;
        } catch (e) {
            setError(e?.response?.data?.message || "No se pudo guardar el perfil. Intentá de nuevo.");
            return false;
        } finally {
            setGuardando(false);
        }
    };

    return { paciente, cargando, error, guardando, handleGuardar };
}

export default usePacientePerfil;
