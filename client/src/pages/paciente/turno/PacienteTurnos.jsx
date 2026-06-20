import "../Paciente.css";

import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";
import { usePacienteTurnos } from "../../../hooks/usePacienteTurnos";

import {
    formatearEstado,
    formatearFecha,
    formatearHora,
} from "../../../utils/turnoUtils";

function PacienteTurnos() {
    const { usuario } = useAuth();

    const pacienteId =
        usuario?.perfilId ||
        usuario?.pacienteId;

    const {
        turnos,
        cargando,
        error,
    } = usePacienteTurnos(pacienteId);

    return (
        <section
            className="paciente-page"
            aria-label="Mis turnos futuros"
        >
            <h1>Mis turnos</h1>

            <p className="paciente-description">
                Acá podés consultar tus próximos turnos.
            </p>

            {cargando && <Spinner />}

            {error && (
                <p className="mensaje-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando && !error && turnos.length === 0 && (
                <p className="mensaje-vacio" role="status">
                    No tenés turnos futuros.
                </p>
            )}

            {!cargando && !error && turnos.length > 0 && (
                <div
                    className="turnos-lista"
                    role="list"
                    aria-label="Turnos futuros"
                >
                    {turnos.map((turno) => (
                        <article
                            className="turno-paciente-card"
                            role="listitem"
                            key={turno._id}
                        >
                            <h2>
                                {turno.servicio?.nombre ||
                                    "Servicio no informado"}
                            </h2>

                            <p>
                                <strong>Médico:</strong>{" "}
                                {turno.profesional?.nombre ||
                                    "No informado"}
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
                        </article>
                    ))}
                </div>
            )}
        </section>
    );
}

export default PacienteTurnos;