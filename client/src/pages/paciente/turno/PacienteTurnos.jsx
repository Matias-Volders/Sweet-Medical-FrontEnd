import "../Paciente.css";
import Button from "../../../components/button/Button";

function PacienteTurnos() {
    return (
        <section className="paciente-page">
            <h1>Mis turnos</h1>

            <p className="paciente-description">
                Acá podés ver tus turnos reservados y cancelarlos si es necesario.
            </p>

            <div className="turnos-lista">
                <div className="turno-paciente-card">
                    <h2>Consulta clínica</h2>
                    <p><strong>Médico:</strong> Dra. Laura Martínez</p>
                    <p><strong>Fecha:</strong> 12/06/2026</p>
                    <p><strong>Horario:</strong> 10:30 hs</p>
                    <p><strong>Sede:</strong> Palermo</p>
                    <p><strong>Estado:</strong> Reservado</p>

                    <div className="acciones">
                        <Button tipo="cancelar" ariaLabel="Cancelar turno">Cancelar turno</Button>
                    </div>
                </div>

                <div className="turno-paciente-card">
                    <h2>Cardiología</h2>
                    <p><strong>Médico:</strong> Dr. Carlos Pérez</p>
                    <p><strong>Fecha:</strong> 20/06/2026</p>
                    <p><strong>Horario:</strong> 15:00 hs</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                    <p><strong>Estado:</strong> Confirmado</p>

                    <div className="acciones">
                        <Button tipo="cancelar" ariaLabel="Cancelar turno">Cancelar turno</Button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default PacienteTurnos;
