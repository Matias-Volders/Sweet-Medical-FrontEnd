import { useState } from "react";
import Button from "../button/Button";
import FormularioCambioFecha from "./FormularioCambioFecha";
import FormularioCancelacion from "./FormularioCancelacion";
import ModalConfirmacion from "../modal/ModalConfirmacion";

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
                               agregarToast,
                           }) {
    const [mostrarFormularioCambio, setMostrarFormularioCambio] = useState(false);
    const [mostrarFormularioCancelacion, setMostrarFormularioCancelacion] = useState(false);
    const [accionPropuestaPendiente, setAccionPropuestaPendiente] = useState(null);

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
            agregarToast("Turno cancelado correctamente.", "exito");
        }
    };

    const handleSolicitarCambio = async (nuevaFechaHora) => {
        const solicitado = await solicitarCambioFecha(
            turno._id,
            nuevaFechaHora
        );

        if (solicitado) {
            agregarToast("Solicitud de cambio enviada correctamente.", "exito");
            setMostrarFormularioCambio(false);
        }
    };

    const handleResponderCambio = async (aceptar) => {
        const respondido = await responderCambioFecha(turno._id, aceptar);

        if (respondido) {
            setAccionPropuestaPendiente(null);
            agregarToast("Respuesta registrada correctamente.", "exito");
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
                        onClick={() => setAccionPropuestaPendiente("aceptar")}
                        disabled={cargandoAccion}
                    >
                        Aceptar cambio
                    </Button>

                    <Button
                        tipo="cancelar"
                        type="button"
                        ariaLabel="Rechazar propuesta de cambio"
                        onClick={() => setAccionPropuestaPendiente("rechazar")}
                        disabled={cargandoAccion}
                    >
                        Rechazar cambio
                    </Button>
                </div>
            )}

            {accionPropuestaPendiente && (
                <ModalConfirmacion
                    titulo={
                        accionPropuestaPendiente === "aceptar"
                            ? "Aceptar cambio de fecha"
                            : "Rechazar cambio de fecha"
                    }
                    mensaje={`¿Seguro que querés ${accionPropuestaPendiente} esta propuesta de cambio?`}
                    onConfirmar={() => handleResponderCambio(accionPropuestaPendiente === "aceptar")}
                    onClose={() => setAccionPropuestaPendiente(null)}
                    disabled={cargandoAccion}
                    textoConfirmar={accionPropuestaPendiente === "aceptar" ? "Aceptar cambio" : "Rechazar cambio"}
                    tipoConfirmar={accionPropuestaPendiente === "aceptar" ? "confirmar" : "cancelar"}
                />
            )}
        </article>
    );
}

export default TurnoPacienteCard;