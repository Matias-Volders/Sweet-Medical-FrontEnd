import "../Medico.css";

function MedicoTurnos() {
    return (
        <section className="medico-page">
            <h1>Mis turnos</h1>

            <p className="medico-description">
                Acá el médico puede ver sus próximos turnos y realizar acciones sobre ellos.
            </p>

            <div className="turnos-lista">
                <div className="turno-medico-card">
                    <h2>Consulta clínica</h2>
                    <p><strong>Paciente:</strong> María González</p>
                    <p><strong>Fecha:</strong> 12/06/2026</p>
                    <p><strong>Horario:</strong> 10:30 hs</p>
                    <p><strong>Sede:</strong> Palermo</p>
                    <p><strong>Estado:</strong> Confirmado</p>

                    <div className="acciones">
                        <button>Marcar realizado</button>
                        <button className="boton-secundario">Proponer cambio</button>
                        <button className="boton-peligro">Cancelar</button>
                    </div>
                </div>

                <div className="turno-medico-card">
                    <h2>Cardiología</h2>
                    <p><strong>Paciente:</strong> Juan Pérez</p>
                    <p><strong>Fecha:</strong> 14/06/2026</p>
                    <p><strong>Horario:</strong> 15:00 hs</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                    <p><strong>Estado:</strong> Pendiente</p>

                    <div className="acciones">
                        <button>Marcar realizado</button>
                        <button className="boton-secundario">Proponer cambio</button>
                        <button className="boton-peligro">Cancelar</button>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default MedicoTurnos;