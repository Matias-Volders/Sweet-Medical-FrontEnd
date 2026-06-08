import "./TurnoCard.css";

function TurnoCard({ turno, accion }) {
    return (
        <div className="turno-card">
            <h3>{turno.servicio?.nombre}</h3>
            <p><strong>Médico:</strong> {turno.profesional?.nombre}</p>
            <p><strong>Fecha:</strong> {new Date(turno.fechaHora).toLocaleDateString()}</p>
            <p><strong>Horario:</strong> {new Date(turno.fechaHora).toLocaleTimeString()}</p>
            <p><strong>Sede:</strong> {turno.sede}</p>
            <p><strong>Costo estimado:</strong> ${turno.costo}</p>
            {accion}
        </div>
    );
}

export default TurnoCard;