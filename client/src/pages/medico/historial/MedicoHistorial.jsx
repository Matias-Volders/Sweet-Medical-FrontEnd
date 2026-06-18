import { useEffect, useState } from "react";
import "../Medico.css";

import apiClient from "../../../api/apiClient";
import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Spinner from "../../../components/spinner/Spinner";
import { useAuth } from "../../../context/AuthContext";

import {
    esTurnoHistorico,
    formatearCobertura,
    formatearEstado,
    formatearFecha,
    formatearHora,
    obtenerProfesional,
    obtenerServicio,
} from "../../../utils/turnoUtils";

const normalizarTexto = (texto = "") =>
    texto
        .toString()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

function MedicoHistorial() {
    const { usuario } = useAuth();

    const medicoId =
        usuario?.perfilId ||
        usuario?.medicoId;

    const [inputBusqueda, setBusqueda] = useState("");
    const [pacientes, setPacientes] = useState([]);
    const [
        pacientesEncontrados,
        setPacientesEncontrados,
    ] = useState([]);

    const [
        pacienteSeleccionado,
        setPacienteSeleccionado,
    ] = useState(null);

    const [historial, setHistorial] = useState([]);

    const [
        cargandoPacientes,
        setCargandoPacientes,
    ] = useState(true);

    const [
        cargandoHistorial,
        setCargandoHistorial,
    ] = useState(false);

    const [error, setError] = useState("");
    const [
        mensajeBusqueda,
        setMensajeBusqueda,
    ] = useState("");

    useEffect(() => {
        const cargarPacientes = async () => {
            try {
                setCargandoPacientes(true);

                const response =
                    await apiClient.get("/pacientes");

                setPacientes(response.data || []);
            } catch (error) {
                console.error(
                    "Error al cargar los pacientes:",
                    error
                );

                setError(
                    "No se pudo cargar la lista de pacientes."
                );
            } finally {
                setCargandoPacientes(false);
            }
        };

        cargarPacientes();
    }, []);

    const manejarBusqueda = (event) => {
        event.preventDefault();

        const termino =
            normalizarTexto(inputBusqueda);

        setError("");
        setPacienteSeleccionado(null);
        setHistorial([]);

        if (!termino) {
            setPacientesEncontrados([]);

            setMensajeBusqueda(
                "Ingresá un nombre, usuario, correo o DNI."
            );

            return;
        }

        const encontrados = pacientes.filter(
            (paciente) => {
                const datosPaciente =
                    normalizarTexto(
                        `${
                            paciente.nombre || ""
                        } ${
                            paciente.dni || ""
                        } ${
                            paciente.usuario || ""
                        } ${
                            paciente.usuarioId
                                ?.email || ""
                        }`
                    );

                return datosPaciente.includes(
                    termino
                );
            }
        );

        setPacientesEncontrados(encontrados);

        setMensajeBusqueda(
            encontrados.length === 0
                ? "No se encontraron pacientes con ese criterio."
                : ""
        );
    };

    const cargarHistorialPaciente = async (
        paciente
    ) => {
        if (!medicoId) {
            setError(
                "No se encontró el perfil del médico."
            );
            return;
        }

        try {
            setCargandoHistorial(true);
            setError("");
            setMensajeBusqueda("");
            setPacienteSeleccionado(paciente);
            setHistorial([]);

            const response = await apiClient.get(
                `/turnos/medico/${medicoId}/paciente/${paciente._id}/historial`
            );

            const turnosHistoricos = (
                response.data || []
            )
                .filter(esTurnoHistorico)
                .sort(
                    (turnoA, turnoB) =>
                        new Date(
                            turnoB.fechaHora
                        ).getTime() -
                        new Date(
                            turnoA.fechaHora
                        ).getTime()
                );

            setHistorial(turnosHistoricos);
        } catch (error) {
            console.error(
                "Error al cargar el historial:",
                error
            );

            setError(
                error.response?.data?.message ||
                "No se pudo cargar el historial del paciente."
            );
        } finally {
            setCargandoHistorial(false);
        }
    };

    return (
        <section
            className="medico-page"
            aria-label="Historial de turnos por paciente"
        >
            <h1>Historial de paciente</h1>

            <p className="medico-description">
                Buscá un paciente y consultá los turnos que
                tuvo con vos.
            </p>

            <form
                className="medico-form"
                onSubmit={manejarBusqueda}
            >
                <Input
                    label="Buscar paciente"
                    placeholder="Nombre, usuario, correo o DNI"
                    value={inputBusqueda}
                    onChange={(event) =>
                        setBusqueda(event.target.value)
                    }
                    required
                />

                <Button
                    type="submit"
                    tipo="confirmar"
                    ariaLabel="Buscar paciente"
                    disabled={cargandoPacientes}
                >
                    Buscar paciente
                </Button>
            </form>

            {cargandoPacientes && <Spinner />}

            {error && (
                <p
                    className="mensaje-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {mensajeBusqueda && (
                <p
                    className="mensaje-vacio"
                    role="status"
                >
                    {mensajeBusqueda}
                </p>
            )}

            {!cargandoPacientes &&
                pacientesEncontrados.length > 0 && (
                    <div
                        className="resultados-pacientes"
                        role="list"
                        aria-label="Pacientes encontrados"
                    >
                        <h2>Pacientes encontrados</h2>

                        {pacientesEncontrados.map(
                            (paciente) => (
                                <article
                                    className="paciente-resultado-card"
                                    role="listitem"
                                    key={paciente._id}
                                >
                                    <div>
                                        <p>
                                            <strong>
                                                Nombre:
                                            </strong>{" "}
                                            {paciente.nombre}
                                        </p>

                                        <p>
                                            <strong>
                                                DNI:
                                            </strong>{" "}
                                            {paciente.dni}
                                        </p>

                                        <p>
                                            <strong>
                                                Usuario:
                                            </strong>{" "}
                                            {paciente.usuario}
                                        </p>
                                    </div>

                                    <Button
                                        type="button"
                                        tipo="simple"
                                        ariaLabel={`Ver historial de ${paciente.nombre}`}
                                        onClick={() =>
                                            cargarHistorialPaciente(
                                                paciente
                                            )
                                        }
                                    >
                                        Ver historial
                                    </Button>
                                </article>
                            )
                        )}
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
                    <p
                        className="mensaje-vacio"
                        role="status"
                    >
                        No hay turnos anteriores con este
                        paciente.
                    </p>
                )}

            {!cargandoHistorial &&
                historial.length > 0 && (
                    <div
                        className="historial-lista"
                        role="list"
                        aria-label={`Historial de ${pacienteSeleccionado?.nombre}`}
                    >
                        {historial.map((turno) => {
                            const profesional =
                                obtenerProfesional(turno);

                            const servicio =
                                obtenerServicio(turno);

                            const costo =
                                turno.costoFinal ??
                                turno.costo;

                            return (
                                <article
                                    className="historial-card"
                                    role="listitem"
                                    key={turno._id}
                                >
                                    <p>
                                        <strong>
                                            Paciente:
                                        </strong>{" "}
                                        {
                                            pacienteSeleccionado
                                                ?.nombre
                                        }
                                    </p>

                                    <p>
                                        <strong>
                                            Médico:
                                        </strong>{" "}
                                        {profesional?.nombre ||
                                            "No informado"}
                                    </p>

                                    <p>
                                        <strong>
                                            Servicio:
                                        </strong>{" "}
                                        {servicio?.nombre ||
                                            "No informado"}
                                    </p>

                                    <p>
                                        <strong>
                                            Fecha:
                                        </strong>{" "}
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
                                        <strong>
                                            Sede:
                                        </strong>{" "}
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

                                    {turno.motivoCancelacion && (
                                        <p>
                                            <strong>
                                                Motivo de cancelación:
                                            </strong>{" "}
                                            {
                                                turno.motivoCancelacion
                                            }
                                        </p>
                                    )}

                                    {turno.cobertura && (
                                        <p>
                                            <strong>
                                                Cobertura:
                                            </strong>{" "}
                                            {formatearCobertura(
                                                turno.cobertura
                                            )}
                                        </p>
                                    )}

                                    {costo !== undefined &&
                                        costo !== null && (
                                            <p>
                                                <strong>
                                                    Costo:
                                                </strong>{" "}
                                                ${costo}
                                            </p>
                                        )}
                                </article>
                            );
                        })}
                    </div>
                )}
        </section>
    );
}

export default MedicoHistorial;