import "../Paciente.css";

import Spinner from "../../../components/spinner/Spinner";
import TurnoPacienteCard from "../../../components/turnos/TurnoPacienteCard";
import { useAuth } from "../../../context/AuthContext";
import { usePacienteTurnos } from "../../../hooks/usePacienteTurnos";

function PacienteTurnos() {
    const { usuario } = useAuth();

    const pacienteId =
        usuario?.perfilId ||
        usuario?.pacienteId;

    const {
        turnos,
        cargando,
        cargandoAccion,
        error,
        cancelarTurno,
        solicitarCambioFecha,
        responderCambioFecha,
    } = usePacienteTurnos(pacienteId);

    return (
        <section
            className="paciente-page"
            aria-label="Mis turnos futuros"
        >
            <h1>Mis turnos</h1>

            <p className="paciente-description">
                Acá podés consultar tus próximos turnos, cancelarlos o solicitar
                un cambio de fecha.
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
                        <TurnoPacienteCard
                            key={turno._id}
                            turno={turno}
                            cargandoAccion={cargandoAccion}
                            cancelarTurno={cancelarTurno}
                            solicitarCambioFecha={solicitarCambioFecha}
                            responderCambioFecha={responderCambioFecha}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default PacienteTurnos;