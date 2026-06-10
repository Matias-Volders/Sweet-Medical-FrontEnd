import "../Paciente.css";
import Button from "../../../components/button/Button";

function PacienteTurnos() {
    return (
        <section className="paciente-page" aria-label="Mis turnos reservados">
            <h1>Mis turnos</h1>

            <p className="paciente-description">
                Acá podés ver tus turnos reservados y cancelarlos si es necesario.
            </p>

            <div className="turnos-lista" role="list" aria-label="Turnos reservados">
                <article className="turno-paciente-card" role="listitem" aria-label="Turno de Consulta clínica con Dra. Laura Martínez - Reservado">
                    <h2>Consulta clínica</h2>
                    <p><strong>Médico:</strong> Dra. Laura Martínez</p>
                    <p><strong>Fecha:</strong> 12/06/2026</p>
                    <p><strong>Horario:</strong> 10:30 hs</p>
                    <p><strong>Sede:</strong> Palermo</p>
                    <p><strong>Estado:</strong> Reservado</p>

                    <div className="acciones">
                        <Button tipo="cancelar" ariaLabel="Cancelar turno">Cancelar turno</Button>
                    </div>
                </article>

                <article className="turno-paciente-card" role="listitem" aria-label="Turno de Cardiología con Dr. Carlos Pérez - Confirmado">
                    <h2>Cardiología</h2>
                    <p><strong>Médico:</strong> Dr. Carlos Pérez</p>
                    <p><strong>Fecha:</strong> 20/06/2026</p>
                    <p><strong>Horario:</strong> 15:00 hs</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                    <p><strong>Estado:</strong> Confirmado</p>

                    <div className="acciones">
                        <Button tipo="cancelar" ariaLabel="Cancelar turno">Cancelar turno</Button>
                    </div>
                </article>
            </div>
        </section>
    );
}

export default PacienteTurnos;
