import {
    formatearEstado,
    formatearFecha,
    formatearHora,
} from "../../utils/turnoUtils";

function TurnoResumen({ turno, children, after, mostrarEstado = true }) {
    return (
        <>
            <h2>{turno.servicio?.nombre || "Servicio no informado"}</h2>

            {children}

            <p>
                <strong>Fecha:</strong>{" "}
                {formatearFecha(turno.fechaHora)}
            </p>

            <p>
                <strong>Horario:</strong>{" "}
                {formatearHora(turno.fechaHora)}
            </p>

            <p>
                <strong>Sede:</strong>{" "}
                {turno.sede || "No informada"}
            </p>

            {mostrarEstado && (
                <p>
                    <strong>Estado:</strong>{" "}
                    {formatearEstado(turno.estado)}
                </p>
            )}

            {after}
        </>
    );
}

export default TurnoResumen;