import { useState } from "react";
import Button from "../button/Button";
import FormularioCambioFecha from "./FormularioCambioFecha";
import FormularioCancelacion from "./FormularioCancelacion";

import {
    formatearEstado,
    formatearFecha,
    formatearHora,
} from "../../utils/turnoUtils";

function TurnoPacienteCard({
                               turno,
                               cargandoAccion,
                               cancelarTurno,
                               solicitarCambioFecha,
                               responderCambioFecha,
                           }) {
    const [mostrarFormularioCambio, setMostrarFormularioCambio] = useState(false);
    const [mostrarFormularioCancelacion, setMostrarFormularioCancelacion] = useState(false);

    const propuestaPendiente =
        turno.propuestaCambio?.estado === "PENDIENTE";

    const propuestaDelMedico =
        propuestaPendiente &&
        turno.propuestaCambio?.propuestoPor === "MEDICO";

    const propuestaDelPaciente =
        propuestaPendiente &&
        turno.propuestaCambio?.propuestoPor === "PACIENTE";

    const handleCancelarTurno = async (motivo) => {
        const cancelado = await cancelarTurno(turno._id, motivo);

        if (cancelado) {
            setMostrarFormularioCancelacion(false);
            alert("Turno cancelado correctamente.");
        }
    };

    const handleSolicitarCambio = async (nuevaFechaHora) => {
        const solicitado = await solicitarCambioFecha(
            turno._id,
            nuevaFechaHora
        );

        if (solicitado) {
            alert("Solicitud de cambio enviada correctamente.");
            setMostrarFormularioCambio(false);
        }
    };

    const handleResponderCambio = async (aceptar) => {
        const texto = aceptar ? "aceptar" : "rechazar";

        const confirma = window.confirm(
            `¿Seguro que querés ${texto} esta propuesta de cambio?`
        );

        if (!confirma) {
            return;
        }

        const respondido = await responderCambioFecha(turno._id, aceptar);

        if (respondido) {
            alert("Respuesta registrada correctamente.");
        }
    };

    return (
        <article className="turno-paciente-card" role="listitem">
            <h2>
                {turno.servicio?.nombre || "Servicio no informado"}
            </h2>

            <p>
                <strong>Médico:</strong>{" "}
                {turno.profesional?.nombre || "No informado"}
            </p>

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

            <p>
                <strong>Estado:</strong>{" "}
                {formatearEstado(turno.estado)}
            </p>

            {propuestaPendiente && (
                <p>
                    <strong>Propuesta de cambio:</strong>{" "}
                    {formatearFecha(turno.propuestaCambio.nuevaFechaHora)}{" "}
                    a las{" "}
                    {formatearHora(turno.propuestaCambio.nuevaFechaHora)}
                </p>
            )}

            {propuestaDelPaciente && (
                <p className="mensaje-vacio" role="status">
                    Tu solicitud de cambio está pendiente de respuesta del médico.
                </p>
            )}

            <div className="acciones">
                <Button
                    tipo="cancelar"
                    type="button"
                    ariaLabel="Cancelar turno"
                    onClick={() => setMostrarFormularioCancelacion(true)}
                    disabled={cargandoAccion}
                >
                    Cancelar turno
                </Button>

                {!propuestaPendiente && (
                    <Button
                        tipo="simple"
                        type="button"
                        ariaLabel="Solicitar cambio de fecha"
                        onClick={() => setMostrarFormularioCambio(true)}
                        disabled={cargandoAccion}
                    >
                        Solicitar cambio
                    </Button>
                )}
            </div>

            {mostrarFormularioCambio && (
                <FormularioCambioFecha
                    titulo="Solicitar cambio de fecha"
                    onSubmit={handleSolicitarCambio}
                    onClose={() => setMostrarFormularioCambio(false)}
                    disabled={cargandoAccion}
                    textoBoton="Enviar solicitud"
                />
            )}

            {mostrarFormularioCancelacion && (
                <FormularioCancelacion
                    onConfirmar={handleCancelarTurno}
                    onClose={() => setMostrarFormularioCancelacion(false)}
                    disabled={cargandoAccion}
                />
            )}

            {propuestaDelMedico && (
                <div className="acciones">
                    <Button
                        tipo="confirmar"
                        type="button"
                        ariaLabel="Aceptar propuesta de cambio"
                        onClick={() => handleResponderCambio(true)}
                        disabled={cargandoAccion}
                    >
                        Aceptar cambio
                    </Button>

                    <Button
                        tipo="cancelar"
                        type="button"
                        ariaLabel="Rechazar propuesta de cambio"
                        onClick={() => handleResponderCambio(false)}
                        disabled={cargandoAccion}
                    >
                        Rechazar cambio
                    </Button>
                </div>
            )}
        </article>
    );
}

export default TurnoPacienteCard;