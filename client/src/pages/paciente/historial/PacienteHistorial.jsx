import "../Paciente.css";

function PacienteHistorial() {
    return (
        <section className="paciente-page">
            <h1>Mi historial</h1>

            <p className="paciente-description">
                Acá podés consultar todos tus turnos anteriores y su estado final.
            </p>

            <div className="historial-lista">
                <div className="historial-card">
                    <p><strong>Servicio:</strong> Consulta clínica</p>
                    <p><strong>Médico:</strong> Dra. Laura Martínez</p>
                    <p><strong>Fecha:</strong> 02/05/2026</p>
                    <p><strong>Sede:</strong> Palermo</p>
                    <p><strong>Estado:</strong> Realizado</p>
                </div>

                <div className="historial-card">
                    <p><strong>Servicio:</strong> Cardiología</p>
                    <p><strong>Médico:</strong> Dr. Carlos Pérez</p>
                    <p><strong>Fecha:</strong> 18/04/2026</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                    <p><strong>Estado:</strong> Cancelado</p>
                </div>
            </div>
        </section>
    );
}

export default PacienteHistorial;
