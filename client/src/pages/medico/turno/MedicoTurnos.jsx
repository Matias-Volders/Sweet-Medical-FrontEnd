import { useState } from "react";
import "../Medico.css";

import Spinner from "../../../components/spinner/Spinner";
import TurnoMedicoCard from "../../../components/turnos/TurnoMedicoCard";
import ToastContainer from "../../../components/toasts/ToastContainer";
import Paginacion from "../../../components/paginacion/Paginacion";
import { useAuth } from "../../../context/AuthContext";
import { useMedicoTurnos } from "../../../hooks/useMedicoTurnos";
import { useToast } from "../../../hooks/useToast";

const ITEMS_POR_PAGINA = 6;

function MedicoTurnos() {
    const { usuario } = useAuth();
    const { toasts, agregarToast, quitarToast } = useToast();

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

    const [paginaActual, setPaginaActual] = useState(1);

    const totalPaginas = Math.max(1, Math.ceil(turnos.length / ITEMS_POR_PAGINA));
    const paginaSegura = Math.min(paginaActual, totalPaginas);

    const turnosDeLaPagina = turnos.slice(
        (paginaSegura - 1) * ITEMS_POR_PAGINA,
        paginaSegura * ITEMS_POR_PAGINA
    );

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
                <>
                    <div
                        className="turnos-grid-medico"
                        role="list"
                        aria-label="Mis turnos"
                    >
                        {turnosDeLaPagina.map((turno) => (
                            <TurnoMedicoCard
                                key={turno._id}
                                turno={turno}
                                cargandoAccion={cargandoAccion}
                                cancelarTurno={cancelarTurno}
                                marcarRealizado={marcarRealizado}
                                proponerCambio={proponerCambio}
                                responderCambioFecha={responderCambioFecha}
                                agregarToast={agregarToast}
                            />
                        ))}
                    </div>

                    <Paginacion
                        currentPage={paginaSegura}
                        totalPaginas={totalPaginas}
                        onPageChange={setPaginaActual}
                    />
                </>
            )}

            <ToastContainer toasts={toasts} onClose={quitarToast} />
        </section>
    );
}

export default MedicoTurnos;