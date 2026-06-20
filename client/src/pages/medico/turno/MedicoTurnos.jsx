import "../Medico.css";

import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";
import { useMedicoTurnos } from "../../../hooks/useMedicoTurnos";

import {
    formatearEstado,
    formatearFecha,
    formatearHora,
} from "../../../utils/turnoUtils";

function MedicoTurnos() {
    const { usuario } = useAuth();

    const medicoId =
        usuario?.perfilId ||
        usuario?.medicoId;

    const {
        turnos,
        cargando,
        error,
    } = useMedicoTurnos(medicoId);

    return (
        <section
            className="medico-page"
            aria-label="Listado de turnos del médico"
        >
            <h1>Mis turnos</h1>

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
                    aria-label="Mis turnos"
                >
                    {turnos.map((turno) => (
                        <article
                            className="turno-medico-card"
                            role="listitem"
                            key={turno._id}
                        >
                            <h2>
                                {turno.servicio?.nombre ||
                                    "Servicio no informado"}
                            </h2>

                            <p>
                                <strong>Paciente:</strong>{" "}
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

export default MedicoTurnos;