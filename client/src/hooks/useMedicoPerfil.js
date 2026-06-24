import { useEffect, useState} from "react";
import { obtenerPerfil, modificarPerfil, modificarUsuario } from "../api/perfilAPI";
import {obtenerServicios} from "../api/serviciosApi";
import { useAuth} from "../context/AuthContext";

function useMedicoPerfil(usuario) {
    const { setUsuario } = useAuth();
    const [medico, setMedico] = useState(null);
    const [serviciosDisponibles, setServiciosDisponibles] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        const cargarMedico = async () => {
            if (!usuario?.perfilId) {
                setCargando(false);
                return;
            }

            try {
                setError("");
                setCargando(true);
                const [data, servicios] = await Promise.all([
                    obtenerPerfil("MEDICO", usuario.perfilId),
                    obtenerServicios(),
                ]);
                setMedico(data);
                setServiciosDisponibles(servicios);
            } catch (error) {
                setError("No se pudieron cargar los datos completos del medico.");
            } finally {
                setCargando(false);
            }
        };
        cargarMedico();
    }, [usuario]);

    const handleGuardar = async (form) => {
        setGuardando(true);
        setError("");
        try {
            await modificarPerfil("MEDICO", usuario.perfilId, {
                nombre: form.nombre,
                sedes: [form.sede],
                servicios: form.servicios
            });
            if (form.email !== usuario.email) {
                await modificarUsuario(usuario.id, { email: form.email });
                // Actualizamos el usuario en el contexto y en el localStorage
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

    return { medico, serviciosDisponibles, cargando, error, guardando, handleGuardar};
}

export default useMedicoPerfil;