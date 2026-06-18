import { useEffect, useState } from "react";
import "../Medico.css";

import apiClient from "../../../api/apiClient";
import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";

import {
    esTurnoFuturo,
    formatearEstado,
    formatearFecha,
    formatearHora,
    obtenerIdRelacionado,
} from "../../../utils/turnoUtils";

function MedicoTurnos() {
    const { usuario } = useAuth();

    const medicoId =
        usuario?.perfilId ||
        usuario?.medicoId;

    const [turnos, setTurnos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const cargarTurnos = async () => {
            if (!medicoId) {
                setError(
                    "No se encontró el perfil del médico."
                );
                setCargando(false);
                return;
            }

            try {
                setCargando(true);
                setError("");

                const [
                    turnosResponse,
                    pacientesResponse,
                    serviciosResponse,
                ] = await Promise.all([
                    apiClient.get(
                        `/turnos/medico/${medicoId}`
                    ),
                    apiClient.get("/pacientes"),
                    apiClient.get("/servicios"),
                ]);

                const pacientesPorId = new Map(
                    (pacientesResponse.data || []).map(
                        (paciente) => [
                            String(paciente._id),
                            paciente,
                        ]
                    )
                );

                const serviciosPorId = new Map(
                    (serviciosResponse.data || []).map(
                        (servicio) => [
                            String(servicio._id),
                            servicio,
                        ]
                    )
                );

                const turnosFuturos = (
                    turnosResponse.data || []
                )
                    .filter(esTurnoFuturo)
                    .map((turno) => {
                        const pacienteId =
                            obtenerIdRelacionado(
                                turno.pacienteId
                            );

                        const servicioId =
                            obtenerIdRelacionado(
                                turno.servicioId
                            );

                        return {
                            ...turno,

                            paciente:
                                pacientesPorId.get(
                                    String(pacienteId)
                                ) ||
                                (typeof turno.pacienteId ===
                                "object"
                                    ? turno.pacienteId
                                    : null),

                            servicio:
                                serviciosPorId.get(
                                    String(servicioId)
                                ) ||
                                (typeof turno.servicioId ===
                                "object"
                                    ? turno.servicioId
                                    : null),
                        };
                    })
                    .sort(
                        (turnoA, turnoB) =>
                            new Date(turnoA.fechaHora).getTime() -
                            new Date(turnoB.fechaHora).getTime()
                    );

                setTurnos(turnosFuturos);
            } catch (error) {
                console.error(
                    "Error al cargar los turnos del médico:",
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
    }, [medicoId]);

    return (
        <section
            className="medico-page"
            aria-label="Listado de turnos del médico"
        >
            <h1>Mis turnos</h1>

            <p className="medico-description">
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
                        aria-label="Mis turnos"
                    >
                        {turnos.map((turno) => (
                            <article
                                className="turno-medico-card"
                                role="listitem"
                                key={turno._id}
                                aria-label={`Turno con ${
                                    turno.paciente?.nombre ||
                                    "paciente"
                                } el ${formatearFecha(
                                    turno.fechaHora
                                )}`}
                            >
                                <h2>
                                    {turno.servicio?.nombre ||
                                        "Servicio no informado"}
                                </h2>

                                <p>
                                    <strong>
                                        Paciente:
                                    </strong>{" "}
                                    {turno.paciente?.nombre ||
                                        "No informado"}
                                </p>

                                <p>
                                    <strong>DNI:</strong>{" "}
                                    {turno.paciente?.dni ||
                                        "No informado"}
                                </p>

                                <p>
                                    <strong>Fecha:</strong>{" "}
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
                                    <strong>Sede:</strong>{" "}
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
                            </article>
                        ))}
                    </div>
                )}
        </section>
    );
}

export default MedicoTurnos;