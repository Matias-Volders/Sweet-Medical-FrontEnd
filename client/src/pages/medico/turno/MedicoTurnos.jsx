import "../Medico.css";

import Spinner from "../../../components/spinner/Spinner";
import TurnoMedicoCard from "../../../components/turnos/TurnoMedicoCard";
import { useAuth } from "../../../context/AuthContext";
import { useMedicoTurnos } from "../../../hooks/useMedicoTurnos";

function MedicoTurnos() {
    const { usuario } = useAuth();

    const medicoId =
        usuario?.perfilId ||
        usuario?.medicoId;

    const {
        turnos,
        cargando,
        cargandoAccion,
        error,
        cancelarTurno,
        marcarRealizado,
        proponerCambio,
        responderCambioFecha,
    } = useMedicoTurnos(medicoId);

    return (
        <section
            className="page-container"
            aria-label="Listado de turnos del médico"
        >
            <h1>Mis turnos</h1>

            <p className="page-description">
                Acá podés ver tus turnos reservados, cancelarlos, marcarlos como
                realizados o gestionar cambios de fecha.
            </p>

            {cargando && <Spinner />}

            {error && (
                <p className="mensaje-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando && !error && turnos.length === 0 && (
                <p className="mensaje-vacio" role="status">
                    No tenés turnos reservados o confirmados.
                </p>
            )}

            {!cargando && !error && turnos.length > 0 && (
                <div
                    className="turnos-lista"
                    role="list"
                    aria-label="Mis turnos"
                >
                    {turnos.map((turno) => (
                        <TurnoMedicoCard
                            key={turno._id}
                            turno={turno}
                            cargandoAccion={cargandoAccion}
                            cancelarTurno={cancelarTurno}
                            marcarRealizado={marcarRealizado}
                            proponerCambio={proponerCambio}
                            responderCambioFecha={responderCambioFecha}
                        />
                    ))}
                </div>
            )}
        </section>
    );
}

export default MedicoTurnos;