import "../Medico.css";

import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";
import { useMedicoHistorial } from "../../../hooks/useMedicoHistorial";

import {
    formatearEstado,
    formatearFecha,
    formatearHora,
} from "../../../utils/turnoUtils";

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

    const manejarSubmit = (event) => {
        event.preventDefault();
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
                    id="buscar-historial"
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
                                id="btn-ver-historial"
                                onClick={() =>
                                    seleccionarPaciente(
                                        paciente
                                    )
                                }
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

            {cargandoHistorial && <Spinner />}

            {pacienteSeleccionado &&
                !cargandoHistorial &&
                !error &&
                historial.length === 0 && (
                    <p className="mensaje-vacio">
                        No hay turnos anteriores con este
                        paciente.
                    </p>
                )}

            {!cargandoHistorial &&
                historial.length > 0 && (
                    <div className="historial-lista">
                        {historial.map((turno) => (
                            <article
                                className="historial-card"
                                key={turno._id}
                            >
                                <p>
                                    <strong>Paciente:</strong>{" "}
                                    {
                                        pacienteSeleccionado
                                            .nombre
                                    }
                                </p>

                                <p>
                                    <strong>Servicio:</strong>{" "}
                                    {turno.servicio?.nombre ||
                                        "No informado"}
                                </p>

                                <p>
                                    <strong>Fecha:</strong>{" "}
                                    {formatearFecha(
                                        turno.fechaHora
                                    )}
                                </p>

                                <p>
                                    <strong>Horario:</strong>{" "}
                                    {formatearHora(
                                        turno.fechaHora
                                    )}
                                </p>

                                <p>
                                    <strong>Estado:</strong>{" "}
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

export default MedicoHistorial;