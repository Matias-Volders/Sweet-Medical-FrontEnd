import { useEffect, useState} from "react";
import { obtenerPerfil, modificarPerfil, modificarUsuario } from "../api/perfilAPI";
import { useAuth} from "../context/AuthContext";

function usePacientePerfil(usuario) {
    const { setUsuario } = useAuth();
    const [paciente, setPaciente] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");
    const [guardando, setGuardando] = useState(false);

    useEffect(() => {
        const cargarPaciente = async () => {
            if (!usuario?.perfilId) {
                setCargando(false);
                return;
            }

            try {
                setError("");
                setCargando(true);
                const data = await obtenerPerfil("PACIENTE", usuario.perfilId);
                setPaciente(data);
            } catch (error) {
                setError("No se pudieron cargar los datos completos del paciente.");
            } finally {
                setCargando(false);
            }
        };
        cargarPaciente();
    }, [usuario]);

    const handleGuardar = async (form) => {
        setGuardando(true);
        setError("");
        try {
            await modificarPerfil("PACIENTE", usuario.perfilId, { nombre: form.nombre, dni: form.dni })
            if (form.email !== usuario.email) {
                await modificarUsuario(usuario.id, { email: form.email });
                const usuarioActualizado = { ...usuario, email: form.email };
                setUsuario(usuarioActualizado);
                localStorage.setItem("usuario", JSON.stringify(usuarioActualizado));
            }
            const actualizado = await obtenerPerfil("PACIENTE", usuario.perfilId);
            setPaciente(actualizado);
            // Actualizamos el usuario en el contexto y en el localStorage
            return true;
        } catch (e) {
            setError(e?.response?.data?.message || "No se pudo guardar el perfil. Intentá de nuevo.");
            return false;
        } finally {
            setGuardando(false);
        }
    };

    return { paciente, cargando, error, guardando, handleGuardar};
}

export default usePacientePerfil;