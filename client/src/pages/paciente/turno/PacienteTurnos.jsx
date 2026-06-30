import { useState } from "react";
import "../Paciente.css";

import Spinner from "../../../components/spinner/Spinner";
import TurnoPacienteCard from "../../../components/turnos/TurnoPacienteCard";
import ToastContainer from "../../../components/toasts/ToastContainer";
import Paginacion from "../../../components/paginacion/Paginacion";
import { useAuth } from "../../../context/AuthContext";
import { usePacienteTurnos } from "../../../hooks/usePacienteTurnos";
import { useToast } from "../../../hooks/useToast";

const ITEMS_POR_PAGINA = 6;

function PacienteTurnos() {
    const { usuario } = useAuth();
    const { toasts, agregarToast, quitarToast } = useToast();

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
            aria-label="Mis turnos futuros"
        >
            <h1>Mis turnos</h1>

            <p className="page-description">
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
                <>
                    <div
                        className="turnos-grid-paciente"
                        role="list"
                        aria-label="Turnos futuros"
                    >
                        {turnosDeLaPagina.map((turno) => (
                            <TurnoPacienteCard
                                key={turno._id}
                                turno={turno}
                                cargandoAccion={cargandoAccion}
                                cancelarTurno={cancelarTurno}
                                solicitarCambioFecha={solicitarCambioFecha}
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

export default PacienteTurnos;