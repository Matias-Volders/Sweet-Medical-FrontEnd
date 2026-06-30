import { useState } from "react";
import "../Paciente.css";

import Skeleton from "../../../components/skeleton/Skeleton";
import Paginacion from "../../../components/paginacion/Paginacion";
import { useAuth } from "../../../context/AuthContext";
import { usePacienteHistorial } from "../../../hooks/usePacienteHistorial";

import {
    formatearEstado,
    formatearFecha,
    formatearHora,
} from "../../../utils/turnoUtils";

const ITEMS_POR_PAGINA = 6;

const claseEstado = (estado) => {
    if (estado === "REALIZADO") return "historial-card-realizado";
    if (estado === "CANCELADO") return "historial-card-cancelado";
    return "";
};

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

    const [paginaActual, setPaginaActual] = useState(1);

    const totalPaginas = Math.max(1, Math.ceil(historial.length / ITEMS_POR_PAGINA));
    const paginaSegura = Math.min(paginaActual, totalPaginas);

    const historialDeLaPagina = historial.slice(
        (paginaSegura - 1) * ITEMS_POR_PAGINA,
        paginaSegura * ITEMS_POR_PAGINA
    );

    return (
        <section
            className="page-container"
            aria-label="Mi historial de turnos"
        >
            <h1>Mi historial</h1>

            <p className="page-description">
                Acá podés consultar tus turnos anteriores.
            </p>

            {cargando && (
                <div className="historial-grid" aria-busy="true" aria-live="polite">
                    {[1, 2, 3].map((i) => <Skeleton key={i} />)}
                </div>
            )}

            {error && (
                <p className="mensaje-error" role="alert">
                    {error}
                </p>
            )}

            {!cargando && !error && historial.length === 0 && (
                <p className="mensaje-vacio" role="status">
                    Todavía no tenés turnos en el historial.
                </p>
            )}

            {!cargando && !error && historial.length > 0 && (
                <>
                    <div className="historial-grid" role="list" aria-label="Historial de turnos">
                        {historialDeLaPagina.map((turno) => (
                            <article
                                className={`historial-card ${claseEstado(turno.estado)}`}
                                role="listitem"
                                key={turno._id}
                            >
                                <p>
                                    <strong>Servicio:</strong>{" "}
                                    {turno.servicio?.nombre || "No informado"}
                                </p>

                                <p>
                                    <strong>Médico:</strong>{" "}
                                    {turno.profesional?.nombre || "No informado"}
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

                                {turno.motivoCancelacion && (
                                    <p>
                                        <strong>Motivo:</strong>{" "}
                                        {turno.motivoCancelacion}
                                    </p>
                                )}
                            </article>
                        ))}
                    </div>

                    <Paginacion
                        currentPage={paginaSegura}
                        totalPaginas={totalPaginas}
                        onPageChange={setPaginaActual}
                    />
                </>
            )}
        </section>
    );
}

export default PacienteHistorial;