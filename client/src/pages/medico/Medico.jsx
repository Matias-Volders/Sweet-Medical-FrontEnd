import { Link } from "react-router-dom";
import "./Medico.css";

function Medico() {
    return (
        <section className="medico-page">
            <h1>ESTE ES EL PANEL DEL MEDICO</h1>
            <h6>dsps se cambia y mejora td</h6>

            <p className="medico-description">
                Desde este panel el medico puede consultar sus turnos, administrar su
                disponibilidad y revisar el historial de turnos de un paciente.
            </p>

            <div className="medico-grid">
                <Link to="/medico/turnos" className="medico-card">
                    <h2>Mis turnos</h2>
                    <p>Ver los turnos asignados, marcar turnos como realizados o cancelarlos.</p>
                </Link>

                <Link to="/medico/disponibilidad" className="medico-card">
                    <h2>Disponibilidad</h2>
                    <p>Consultar y administrar los dias, horarios y sedes de atencion.</p>
                </Link>

                <Link to="/medico/historial" className="medico-card">
                    <h2>Historial de paciente</h2>
                    <p>Buscar un paciente y consultar su historial de turnos.</p>
                </Link>
            </div>
        </section>
    );
}

export default Medico;