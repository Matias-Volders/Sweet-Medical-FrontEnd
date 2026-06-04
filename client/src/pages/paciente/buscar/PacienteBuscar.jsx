import "../Paciente.css";

function PacienteBuscar() {
    return (
        <section className="paciente-page">
            <h1>Buscar turnos</h1>

            <p className="paciente-description">
                Filtrá por médico, especialidad, sede o fecha para encontrar el turno
                que necesitás. Tu cobertura se aplica automáticamente.
            </p>

            <form className="paciente-form">
                <label>Especialidad / Práctica</label>
                <input type="text" placeholder="Ej: Cardiología, Ecografía..." />

                <label>Sede</label>
                <input type="text" placeholder="Ej: Palermo, Recoleta..." />

                <label>Fecha desde</label>
                <input type="date" />

                <label>Fecha hasta</label>
                <input type="date" />

                <button type="submit">Buscar turnos</button>
            </form>

            <div className="buscar-lista">
                <h2>Resultados</h2>

                <div className="buscar-card">
                    <h2>Consulta clínica</h2>
                    <p><strong>Médico:</strong> Dra. Laura Martínez</p>
                    <p><strong>Fecha:</strong> 12/06/2026</p>
                    <p><strong>Horario:</strong> 10:30 hs</p>
                    <p><strong>Sede:</strong> Palermo</p>
                    <p><strong>Costo estimado:</strong> $3.500</p>
                    <p><strong>Cobertura:</strong> Total</p>

                    <div className="acciones">
                        <button>Preseleccionar</button>
                    </div>
                </div>

                <div className="buscar-card">
                    <h2>Cardiología</h2>
                    <p><strong>Médico:</strong> Dr. Carlos Pérez</p>
                    <p><strong>Fecha:</strong> 14/06/2026</p>
                    <p><strong>Horario:</strong> 15:00 hs</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                    <p><strong>Costo estimado:</strong> $8.000</p>
                    <p><strong>Cobertura:</strong> Parcial</p>

                    <div className="acciones">
                        <button>Preseleccionar</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default PacienteBuscar;
