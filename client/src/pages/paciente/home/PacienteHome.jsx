import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import "../Paciente.css";

function PacienteHome() {
    const { usuario } = useAuth();

    return (
        <section className="paciente-page">
            <h1>Panel del paciente</h1>

            <p className="paciente-description">
                {usuario?.email
                    ? `Sesión iniciada como ${usuario.email}. Desde acá podés buscar turnos, revisar tus preselecciones y consultar tu historial.`
                    : "Desde este panel podés buscar turnos disponibles, revisar tus turnos reservados y consultar tu historial de atenciones."}
            </p>

            <div className="paciente-grid">
                <Link to="/buscar-turnos" className="paciente-card">
                    <h2>Buscar turnos</h2>
                    <p>Filtrá por especialidad, práctica, sede, fecha y cobertura.</p>
                </Link>

                <Link to="/carrito" className="paciente-card">
                    <h2>Carrito de turnos</h2>
                    <p>Revisá los turnos que preseleccionaste antes de reservar.</p>
                </Link>

                <Link to="/paciente/turnos" className="paciente-card">
                    <h2>Mis turnos</h2>
                    <p>Consultá tus próximos turnos y sus estados.</p>
                </Link>

                <Link to="/paciente/historial" className="paciente-card">
                    <h2>Historial</h2>
                    <p>Consultá tus turnos anteriores.</p>
                </Link>

                <Link to="/servicios" className="paciente-card">
                    <h2>Servicios</h2>
                    <p>Ver especialidades y prácticas disponibles en la plataforma.</p>
                </Link>

                <Link to="/notificaciones" className="paciente-card">
                    <h2>Notificaciones</h2>
                    <p>Leé avisos importantes sobre tus turnos.</p>
                </Link>

                <Link to="/perfil" className="paciente-card">
                    <h2>Perfil</h2>
                    <p>Visualizá tus datos de usuario y paciente.</p>
                </Link>
            </div>
        </section>
    );
}

export default PacienteHome;
