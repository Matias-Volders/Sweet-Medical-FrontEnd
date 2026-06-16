import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

import PerfilPaciente from "./PerfilPaciente";
import PerfilMedico from "./PerfilMedico";

function Perfil() {
    const { usuario, cargandoSesion } = useAuth();

    if (cargandoSesion) {
        return (
            <section className="perfil-page" aria-busy="true" aria-live="polite">
                <p>Cargando perfil...</p>
            </section>
        );
    }

    if (!usuario) {
        return <Navigate to="/login" replace />;
    }

    if (usuario.rol === "PACIENTE") {
        return <PerfilPaciente usuario={usuario} />;
    }

    if (usuario.rol === "MEDICO") {
        return <PerfilMedico usuario={usuario} />;
    }

    return (
        <section className="perfil-page" aria-label="Perfil no disponible">
            <div className="perfil-card">
                <h1>Perfil no disponible</h1>
                <p>No se pudo identificar el rol del usuario.</p>
            </div>
        </section>
    );
}

export default Perfil;