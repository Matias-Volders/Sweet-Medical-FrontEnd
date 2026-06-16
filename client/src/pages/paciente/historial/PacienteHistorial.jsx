import "../Paciente.css";

function PacienteHistorial() {
    return (
        <section className="paciente-page" aria-label="Mi historial de turnos">
            <h1>Mi historial</h1>

            <p className="paciente-description">
                Acá podés consultar todos tus turnos anteriores y su estado final.
            </p>

            <div className="historial-lista" role="list" aria-label="Turnos anteriores">
                <article className="historial-card" role="listitem" aria-label="Turno de Consulta clínica con Dra. Laura Martínez - Realizado">
                    <p><strong>Servicio:</strong> Consulta clínica</p>
                    <p><strong>Médico:</strong> Dra. Laura Martínez</p>
                    <p><strong>Fecha:</strong> 02/05/2026</p>
                    <p><strong>Sede:</strong> Palermo</p>
                    <p><strong>Estado:</strong> Realizado</p>
                </article>

                <article className="historial-card" role="listitem" aria-label="Turno de Cardiología con Dr. Carlos Pérez - Cancelado">
                    <p><strong>Servicio:</strong> Cardiología</p>
                    <p><strong>Médico:</strong> Dr. Carlos Pérez</p>
                    <p><strong>Fecha:</strong> 18/04/2026</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                    <p><strong>Estado:</strong> Cancelado</p>
                </article>
            </div>
        </section>
    );
}

export default PacienteHistorial;
