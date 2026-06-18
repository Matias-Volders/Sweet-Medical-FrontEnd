import { useEffect, useState } from "react";
import "../Paciente.css";

import apiClient from "../../../api/apiClient";
import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";

import {
    esTurnoHistorico,
    formatearCobertura,
    formatearEstado,
    formatearFecha,
    formatearHora,
    obtenerProfesional,
    obtenerServicio,
} from "../../../utils/turnoUtils";

function PacienteHistorial() {
    const { usuario } = useAuth();

    const pacienteId =
        usuario?.perfilId ||
        usuario?.pacienteId;

    const [turnos, setTurnos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const cargarHistorial = async () => {
            if (!pacienteId) {
                setError(
                    "No se encontró el perfil del paciente."
                );
                setCargando(false);
                return;
            }

            try {
                setCargando(true);
                setError("");

                const response = await apiClient.get(
                    `/turnos/paciente/${pacienteId}/historial`
                );

                /*
                Se muestran:
                - Turnos anteriores.
                - Turnos realizados.
                - Turnos cancelados.
                */
                const historial = (response.data || [])
                    .filter(esTurnoHistorico)
                    .sort(
                        (turnoA, turnoB) =>
                            new Date(turnoB.fechaHora).getTime() -
                            new Date(turnoA.fechaHora).getTime()
                    );

                setTurnos(historial);
            } catch (error) {
                console.error(
                    "Error al cargar el historial:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "No se pudo cargar tu historial."
                );
            } finally {
                setCargando(false);
            }
        };

        cargarHistorial();
    }, [pacienteId]);

    return (
        <section
            className="paciente-page"
            aria-label="Mi historial de turnos"
        >
            <h1>Mi historial</h1>

            <p className="paciente-description">
                Acá podés consultar tus turnos anteriores,
                realizados y cancelados.
            </p>

            {cargando && <Spinner />}

            {error && (
                <p
                    className="mensaje-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {!cargando &&
                !error &&
                turnos.length === 0 && (
                    <p
                        className="mensaje-vacio"
                        role="status"
                    >
                        Todavía no tenés turnos en el historial.
                    </p>
                )}

            {!cargando &&
                !error &&
                turnos.length > 0 && (
                    <div
                        className="historial-lista"
                        role="list"
                        aria-label="Turnos anteriores"
                    >
                        {turnos.map((turno) => {
                            const profesional =
                                obtenerProfesional(turno);

                            const servicio =
                                obtenerServicio(turno);

                            const costo =
                                turno.costoFinal ??
                                turno.costo;

                            return (
                                <article
                                    className="historial-card"
                                    role="listitem"
                                    key={turno._id}
                                    aria-label={`Turno de ${
                                        servicio?.nombre ||
                                        "servicio"
                                    } - ${formatearEstado(
                                        turno.estado
                                    )}`}
                                >
                                    <p>
                                        <strong>
                                            Servicio:
                                        </strong>{" "}
                                        {servicio?.nombre ||
                                            "No informado"}
                                    </p>

                                    <p>
                                        <strong>
                                            Médico:
                                        </strong>{" "}
                                        {profesional?.nombre ||
                                            "No informado"}
                                    </p>

                                    <p>
                                        <strong>
                                            Fecha:
                                        </strong>{" "}
                                        {formatearFecha(
                                            turno.fechaHora
                                        )}
                                    </p>

                                    <p>
                                        <strong>
                                            Horario:
                                        </strong>{" "}
                                        {formatearHora(
                                            turno.fechaHora
                                        )}
                                    </p>

                                    <p>
                                        <strong>
                                            Sede:
                                        </strong>{" "}
                                        {turno.sede ||
                                            "No informada"}
                                    </p>

                                    <p>
                                        <strong>
                                            Estado:
                                        </strong>{" "}
                                        {formatearEstado(
                                            turno.estado
                                        )}
                                    </p>

                                    {turno.motivoCancelacion && (
                                        <p>
                                            <strong>
                                                Motivo de cancelación:
                                            </strong>{" "}
                                            {
                                                turno.motivoCancelacion
                                            }
                                        </p>
                                    )}

                                    {turno.cobertura && (
                                        <p>
                                            <strong>
                                                Cobertura:
                                            </strong>{" "}
                                            {formatearCobertura(
                                                turno.cobertura
                                            )}
                                        </p>
                                    )}

                                    {costo !== undefined &&
                                        costo !== null && (
                                            <p>
                                                <strong>
                                                    Costo:
                                                </strong>{" "}
                                                ${costo}
                                            </p>
                                        )}
                                </article>
                            );
                        })}
                    </div>
                )}
        </section>
    );
}

export default PacienteHistorial;