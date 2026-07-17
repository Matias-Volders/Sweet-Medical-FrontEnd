import "./TurnoCard.css";
import TurnoResumen from "../turnos/TurnoResumen";

function TurnoCard({ turno, accion }) {
    return (
        <article
            className="turno-card"
            aria-label={`Turno de ${turno.servicio?.nombre} con ${turno.profesional?.nombre} el ${new Date(turno.fechaHora).toLocaleDateString()}`}
        >
            <TurnoResumen
                turno={turno}
                mostrarEstado={false}
                after={
                    <>
                        <p>
                            <strong>Costo estimado:</strong> ${turno.costo}
                        </p>

                        <p>
                            <strong>Cobertura:</strong> {turno.cobertura}
                        </p>
                    </>
                }
            >
                <p>
                    <strong>Médico:</strong> {turno.profesional?.nombre}
                </p>
            </TurnoResumen>

            {accion}
        </article>
    );
}

export default TurnoCard;