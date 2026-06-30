import { useState } from "react";
import "../Medico.css";

import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Spinner from "../../../components/spinner/Spinner";
import Skeleton from "../../../components/skeleton/Skeleton";
import Paginacion from "../../../components/paginacion/Paginacion";
import TurnoResumen from "../../../components/turnos/TurnoResumen";
import { useAuth } from "../../../context/AuthContext";
import { useMedicoHistorial } from "../../../hooks/useMedicoHistorial";
import { claseEstado } from "../../../utils/turnoUtils";

const ITEMS_POR_PAGINA = 6;

function MedicoHistorial() {
    const { usuario } = useAuth();

    const medicoId =
        usuario?.perfilId ||
        usuario?.medicoId;

    const {
        busqueda,
        setBusqueda,
        resultados,
        pacienteSeleccionado,
        historial,
        cargandoPacientes,
        cargandoHistorial,
        error,
        mensaje,
        buscarPacientes,
        seleccionarPaciente,
    } = useMedicoHistorial(medicoId);

    const [paginaActual, setPaginaActual] = useState(1);

    const totalPaginas = Math.max(1, Math.ceil(historial.length / ITEMS_POR_PAGINA));
    const paginaSegura = Math.min(paginaActual, totalPaginas);

    const historialDeLaPagina = historial.slice(
        (paginaSegura - 1) * ITEMS_POR_PAGINA,
        paginaSegura * ITEMS_POR_PAGINA
    );

    const manejarSubmit = (event) => {
        event.preventDefault();
        setPaginaActual(1);
        buscarPacientes();
    };

    return (
        <section
            className="page-container"
            aria-label="Historial de turnos por paciente"
        >
            <h1>Historial de paciente</h1>

            <form
                className="role-form"
                onSubmit={manejarSubmit}
            >
                <Input
                    label="Buscar paciente"
                    placeholder="Nombre, usuario, correo o DNI"
                    value={busqueda}
                    onChange={(event) =>
                        setBusqueda(event.target.value)
                    }
                    required
                />

                <Button
                    type="submit"
                    tipo="confirmar"
                    disabled={cargandoPacientes}
                >
                    Buscar historial
                </Button>
            </form>

            {cargandoPacientes && <Spinner />}

            {error && (
                <p className="mensaje-error" role="alert">
                    {error}
                </p>
            )}

            {mensaje && (
                <p className="mensaje-vacio" role="status">
                    {mensaje}
                </p>
            )}

            {resultados.length > 0 && (
                <div className="resultados-pacientes">
                    <h2>Pacientes encontrados</h2>

                    {resultados.map((paciente) => (
                        <article
                            className="paciente-resultado-card"
                            key={paciente._id}
                        >
                            <div>
                                <p>
                                    <strong>Nombre:</strong>{" "}
                                    {paciente.nombre}
                                </p>

                                <p>
                                    <strong>DNI:</strong>{" "}
                                    {paciente.dni}
                                </p>
                            </div>

                            <Button
                                type="button"
                                tipo="simple"
                                onClick={() => {
                                    setPaginaActual(1);
                                    seleccionarPaciente(paciente);
                                }}
                            >
                                Ver historial
                            </Button>
                        </article>
                    ))}
                </div>
            )}

            {pacienteSeleccionado && (
                <div className="paciente-seleccionado">
                    <h2>
                        Historial de{" "}
                        {pacienteSeleccionado.nombre}
                    </h2>

                    <p>
                        <strong>DNI:</strong>{" "}
                        {pacienteSeleccionado.dni}
                    </p>
                </div>
            )}

            {cargandoHistorial && (
                <div className="historial-grid" aria-busy="true" aria-live="polite">
                    {[1, 2, 3].map((i) => <Skeleton key={i} />)}
                </div>
            )}

            {pacienteSeleccionado &&
                !cargandoHistorial &&
                !error &&
                historial.length === 0 && (
                    <p className="mensaje-vacio" role="status">
                        No hay turnos anteriores con este paciente.
                    </p>
                )}

            {!cargandoHistorial && historial.length > 0 && (
                <>
                    <div className="historial-grid" role="list" aria-label="Historial del paciente">
                        {historialDeLaPagina.map((turno) => (
                            <article
                                className={`historial-card ${claseEstado(turno.estado)}`}
                                role="listitem"
                                key={turno._id}
                            >
                                <TurnoResumen turno={turno}>
                                    <p>
                                        <strong>Paciente:</strong>{" "}
                                        {pacienteSeleccionado?.nombre || "No informado"}
                                    </p>
                                </TurnoResumen>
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

export default MedicoHistorial;