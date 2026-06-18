import { useEffect, useState } from "react";
import "../Paciente.css";

import apiClient from "../../../api/apiClient";
import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";

import {
    esTurnoFuturo,
    formatearCobertura,
    formatearEstado,
    formatearFecha,
    formatearHora,
    obtenerProfesional,
    obtenerServicio,
} from "../../../utils/turnoUtils";

function PacienteTurnos() {
    const { usuario } = useAuth();

    const pacienteId =
        usuario?.perfilId ||
        usuario?.pacienteId;

    const [turnos, setTurnos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const cargarTurnos = async () => {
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
                El endpoint devuelve todos los turnos.
                Acá dejamos solamente los futuros que estén
                reservados o confirmados.
                */
                const turnosFuturos = (response.data || [])
                    .filter(esTurnoFuturo)
                    .sort(
                        (turnoA, turnoB) =>
                            new Date(turnoA.fechaHora).getTime() -
                            new Date(turnoB.fechaHora).getTime()
                    );

                setTurnos(turnosFuturos);
            } catch (error) {
                console.error(
                    "Error al cargar los turnos del paciente:",
                    error
                );

                setError(
                    error.response?.data?.message ||
                    "No se pudieron cargar tus turnos."
                );
            } finally {
                setCargando(false);
            }
        };

        cargarTurnos();
    }, [pacienteId]);

    return (
        <section
            className="paciente-page"
            aria-label="Mis turnos futuros"
        >
            <h1>Mis turnos</h1>

            <p className="paciente-description">
                Acá podés consultar tus próximos turnos
                reservados y confirmados.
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
                        No tenés turnos futuros.
                    </p>
                )}

            {!cargando &&
                !error &&
                turnos.length > 0 && (
                    <div
                        className="turnos-lista"
                        role="list"
                        aria-label="Turnos futuros"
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
                                    className="turno-paciente-card"
                                    role="listitem"
                                    key={turno._id}
                                    aria-label={`Turno de ${
                                        servicio?.nombre ||
                                        "servicio"
                                    } el ${formatearFecha(
                                        turno.fechaHora
                                    )}`}
                                >
                                    <h2>
                                        {servicio?.nombre ||
                                            "Servicio no informado"}
                                    </h2>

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

export default PacienteTurnos;