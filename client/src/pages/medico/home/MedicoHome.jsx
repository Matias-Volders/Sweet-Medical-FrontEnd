import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import "../Medico.css";

function MedicoHome() {
    const { usuario } = useAuth();

    return (
        <section className="medico-page">
            <h1>Panel del médico</h1>

            <p className="medico-description">
                {usuario?.email
                    ? `Sesión iniciada como ${usuario.email}. Desde acá podés administrar turnos, disponibilidad y servicios.`
                    : "Desde este panel el médico puede consultar sus turnos, administrar su disponibilidad y revisar historiales de pacientes."}
            </p>

            <div className="medico-grid">
                <Link to="/medico/turnos" className="medico-card">
                    <h2>Mis turnos</h2>
                    <p>Ver turnos asignados, cancelarlos o marcarlos como realizados.</p>
                </Link>

                <Link to="/medico/disponibilidad" className="medico-card">
                    <h2>Disponibilidad</h2>
                    <p>Consultar y administrar días, horarios y sedes de atención.</p>
                </Link>

                <Link to="/servicios" className="medico-card">
                    <h2>Servicios</h2>
                    <p>Ver especialidades y prácticas disponibles en la plataforma.</p>
                </Link>

                <Link to="/medico/historial" className="medico-card">
                    <h2>Historial de paciente</h2>
                    <p>Consultar el historial de turnos de un paciente.</p>
                </Link>

                <Link to="/notificaciones" className="medico-card">
                    <h2>Notificaciones</h2>
                    <p>Revisar avisos sobre solicitudes, cambios y cancelaciones.</p>
                </Link>

                <Link to="/perfil" className="medico-card">
                    <h2>Perfil</h2>
                    <p>Visualizar datos de usuario y profesional.</p>
                </Link>
            </div>
        </section>
    );
}

export default MedicoHome;
