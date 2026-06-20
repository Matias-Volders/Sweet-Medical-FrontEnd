import "../Paciente.css";

import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";
import { usePacienteHistorial } from "../../../hooks/usePacienteHistorial";

import {
    formatearEstado,
    formatearFecha,
    formatearHora,
} from "../../../utils/turnoUtils";

function PacienteHistorial() {
    const { usuario } = useAuth();

    const pacienteId =
        usuario?.perfilId ||
        usuario?.pacienteId;

    const {
        historial,
        cargando,
        error,
    } = usePacienteHistorial(pacienteId);

    return (
        <section
            className="paciente-page"
            aria-label="Mi historial de turnos"
        >
            <h1>Mi historial</h1>

            <p className="paciente-description">
                Acá podés consultar tus turnos anteriores.
            </p>

            {cargando && <Spinner />}

            {error && (
                <p className="mensaje-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando &&
                !error &&
                historial.length === 0 && (
                    <p
                        className="mensaje-vacio"
                        role="status"
                    >
                        Todavía no tenés turnos en el historial.
                    </p>
                )}

            {!cargando &&
                !error &&
                historial.length > 0 && (
                    <div
                        className="historial-lista"
                        role="list"
                    >
                        {historial.map((turno) => (
                            <article
                                className="historial-card"
                                role="listitem"
                                key={turno._id}
                            >
                                <p>
                                    <strong>Servicio:</strong>{" "}
                                    {turno.servicio?.nombre ||
                                        "No informado"}
                                </p>

                                <p>
                                    <strong>Médico:</strong>{" "}
                                    {turno.profesional?.nombre ||
                                        "No informado"}
                                </p>

                                <p>
                                    <strong>Fecha:</strong>{" "}
                                    {formatearFecha(
                                        turno.fechaHora
                                    )}
                                </p>

                                <p>
                                    <strong>Horario:</strong>{" "}
                                    {formatearHora(
                                        turno.fechaHora
                                    )}
                                </p>

                                <p>
                                    <strong>Sede:</strong>{" "}
                                    {turno.sede ||
                                        "No informada"}
                                </p>

                                <p>
                                    <strong>Estado:</strong>{" "}
                                    {formatearEstado(
                                        turno.estado
                                    )}
                                </p>

                                {turno.motivoCancelacion && (
                                    <p>
                                        <strong>
                                            Motivo:
                                        </strong>{" "}
                                        {
                                            turno.motivoCancelacion
                                        }
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>
                )}
        </section>
    );
}

export default PacienteHistorial;