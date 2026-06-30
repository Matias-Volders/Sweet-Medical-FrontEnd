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

function TurnoMedicoCard({
                             turno,
                             cargandoAccion,
                             cancelarTurno,
                             marcarRealizado,
                             proponerCambio,
                             responderCambioFecha,
                         }) {
    const [mostrarFormularioCambio, setMostrarFormularioCambio] = useState(false);
    const [mostrarFormularioCancelacion, setMostrarFormularioCancelacion] = useState(false);
    const [mostrarConfirmacionRealizado, setMostrarConfirmacionRealizado] = useState(false);

    const propuestaPendiente =
        turno.propuestaCambio?.estado === "PENDIENTE";

    const propuestaDelPaciente =
        propuestaPendiente &&
        turno.propuestaCambio?.propuestoPor === "PACIENTE";

    const propuestaDelMedico =
        propuestaPendiente &&
        turno.propuestaCambio?.propuestoPor === "MEDICO";

    const handleCancelarTurno = async (motivo) => {
        const cancelado = await cancelarTurno(turno._id, motivo);

        if (cancelado) {
            setMostrarFormularioCancelacion(false);
            alert("Turno cancelado correctamente.");
        }
    };

    const handleMarcarRealizado = async () => {
        const realizado = await marcarRealizado(turno._id);

        if (realizado) {
            setMostrarConfirmacionRealizado(false);
            alert("Turno marcado como realizado.");
        }
    };

    const handleProponerCambio = async (nuevaFechaHora) => {
        const propuesto = await proponerCambio(
            turno._id,
            nuevaFechaHora
        );

        if (propuesto) {
            alert("Propuesta de cambio enviada correctamente.");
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
        <article className="turno-medico-card" role="listitem">
            <h2>
                {turno.servicio?.nombre || "Servicio no informado"}
            </h2>

            <p>
                <strong>Paciente:</strong>{" "}
                {turno.paciente?.nombre || "No informado"}
            </p>

            <p>
                <strong>DNI:</strong>{" "}
                {turno.paciente?.dni || "No informado"}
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

            {propuestaDelMedico && (
                <p className="mensaje-vacio" role="status">
                    Tu propuesta de cambio está pendiente de respuesta del paciente.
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

                <Button
                    tipo="confirmar"
                    type="button"
                    ariaLabel="Marcar turno como realizado"
                    onClick={() => setMostrarConfirmacionRealizado(true)}
                    disabled={cargandoAccion}
                >
                    Marcar realizado
                </Button>

                {!propuestaPendiente && (
                    <Button
                        tipo="simple"
                        type="button"
                        ariaLabel="Proponer cambio de fecha"
                        onClick={() => setMostrarFormularioCambio(true)}
                        disabled={cargandoAccion}
                    >
                        Proponer cambio
                    </Button>
                )}
            </div>

            {mostrarFormularioCambio && (
                <FormularioCambioFecha
                    titulo="Proponer cambio de fecha"
                    onSubmit={handleProponerCambio}
                    onClose={() => setMostrarFormularioCambio(false)}
                    disabled={cargandoAccion}
                    textoBoton="Enviar propuesta"
                />
            )}

            {mostrarFormularioCancelacion && (
                <FormularioCancelacion
                    onConfirmar={handleCancelarTurno}
                    onClose={() => setMostrarFormularioCancelacion(false)}
                    disabled={cargandoAccion}
                />
            )}

            {mostrarConfirmacionRealizado && (
                <ModalConfirmacion
                    titulo="Marcar turno como realizado"
                    mensaje="¿Seguro que querés marcar este turno como realizado?"
                    onConfirmar={handleMarcarRealizado}
                    onClose={() => setMostrarConfirmacionRealizado(false)}
                    disabled={cargandoAccion}
                    textoConfirmar="Marcar realizado"
                />
            )}

            {propuestaDelPaciente && (
                <div className="acciones">
                    <Button
                        tipo="confirmar"
                        type="button"
                        ariaLabel="Aceptar solicitud de cambio"
                        onClick={() => handleResponderCambio(true)}
                        disabled={cargandoAccion}
                    >
                        Aceptar cambio
                    </Button>

                    <Button
                        tipo="cancelar"
                        type="button"
                        ariaLabel="Rechazar solicitud de cambio"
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

export default TurnoMedicoCard;