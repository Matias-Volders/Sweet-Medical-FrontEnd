import "../Medico.css";
import Button from "../../../components/button/Button";

function MedicoTurnos() {
    return (
        <section className="medico-page" aria-label="Listado de turnos del médico">
            <h1>Mis turnos</h1>

            <div className="turnos-lista" role="list" aria-label="Mis turnos">
                <article className="turno-medico-card" role="listitem" aria-label="Turno de Consulta clínica con María González">
                    <h2>Consulta clínica</h2>
                    <p><strong>Paciente:</strong> María González</p>
                    <p><strong>Fecha:</strong> 12/06/2026</p>
                    <p><strong>Horario:</strong> 10:30 hs</p>
                    <p><strong>Sede:</strong> Palermo</p>
                    <p><strong>Estado:</strong> Confirmado</p>

                    <div className="acciones">
                        <Button tipo="confirmar" ariaLabel="Marcar turno como realizado">Marcar realizado</Button>
                        <Button tipo="simple" ariaLabel="Proponer cambio de turno">Proponer cambio</Button>
                        <Button tipo="cancelar" ariaLabel="Cancelar turno">Cancelar</Button>
                    </div>
                </article>

                <article className="turno-medico-card" role="listitem" aria-label="Turno de Cardiología con Juan Pérez">
                    <h2>Cardiología</h2>
                    <p><strong>Paciente:</strong> Juan Pérez</p>
                    <p><strong>Fecha:</strong> 14/06/2026</p>
                    <p><strong>Horario:</strong> 15:00 hs</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                    <p><strong>Estado:</strong> Pendiente</p>

                    <div className="acciones">
                        <Button tipo="confirmar" ariaLabel="Marcar turno como realizado">Marcar realizado</Button>
                        <Button tipo="simple" ariaLabel="Proponer cambio de turno">Proponer cambio</Button>
                        <Button tipo="cancelar" ariaLabel="Cancelar turno">Cancelar</Button>
                    </div>
                </article>
            </div>
        </section>
    );
}

export default MedicoTurnos;