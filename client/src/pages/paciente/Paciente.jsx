import { Link } from "react-router-dom";
import "./Paciente.css";

function Paciente() {
    return (
        <section className="paciente-page">
            <h1>Panel del paciente</h1>

            <p className="paciente-description">
                Desde este panel podés buscar turnos disponibles, revisar tus turnos
                reservados y consultar tu historial de atenciones.
            </p>

            <div className="paciente-grid">
                <Link to="/paciente/buscar" className="paciente-card">
                    <h2>Buscar turnos</h2>
                    <p>Buscá turnos disponibles filtrando por médico, especialidad, sede y fecha.</p>
                </Link>

                <Link to="/paciente/turnos" className="paciente-card">
                    <h2>Mis turnos</h2>
                    <p>Ver tus turnos reservados y cancelarlos si es necesario.</p>
                </Link>

                <Link to="/paciente/historial" className="paciente-card">
                    <h2>Historial</h2>
                    <p>Consultá tus turnos anteriores y su estado final.</p>
                </Link>
            </div>
        </section>
    );
}

export default Paciente;
