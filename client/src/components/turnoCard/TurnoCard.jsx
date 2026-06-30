import "./TurnoCard.css";

function TurnoCard({ turno, accion }) {
    return (
        <article className="turno-card" aria-label={`Turno de ${turno.servicio?.nombre} con ${turno.profesional?.nombre} el ${new Date(turno.fechaHora).toLocaleDateString()}`}>
            <h3>{turno.servicio?.nombre}</h3>
            <p><strong>Médico:</strong> {turno.profesional?.nombre}</p>
            <p><strong>Fecha:</strong> {new Date(turno.fechaHora).toLocaleDateString()}</p>
            <p><strong>Horario:</strong> {new Date(turno.fechaHora).toLocaleTimeString()}</p>
            <p><strong>Sede:</strong> {turno.sede}</p>
            <p><strong>Costo estimado:</strong> ${turno.costo}</p>
            <p><strong>Cobertura:</strong> {turno.cobertura}</p>
            {accion}
        </article>
    );
}

export default TurnoCard;