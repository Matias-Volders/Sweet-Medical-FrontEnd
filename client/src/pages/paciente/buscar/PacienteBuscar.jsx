import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext";
import { useAuth } from "../../../context/AuthContext";
import "../Paciente.css";
import "./PacienteBuscar.css";

import Paginacion from "../../../components/paginacion/Paginacion";
import Button from "../../../components/button/Button";
import Popup from "../../../components/popup/Popup";
import Select from "../../../components/select/Select";
import TurnoCard from "../../../components/turnoCard/TurnoCard";
import Input from "../../../components/input/Input";
import Spinner from "../../../components/spinner/Spinner";
import ToastContainer from "../../../components/toasts/ToastContainer";
import {useToast} from "../../../hooks/useToast";
import { usePacienteBuscar } from "../../../hooks/usePacienteBuscar";

function PacienteBuscar() {
    const { agregarTurno, estaEnCarrito } = useCarrito();
    const { usuario } = useAuth();
    const pacienteId = usuario?.perfilId || usuario?.pacienteId;

    const [inputTipoServicio, setTipoServicio] = useState('');
    const [inputServicioId, setServicioId] = useState('');
    const [inputMedico, setMedico] = useState('');
    const [inputSede, setSede] = useState('');
    const [inputFechaDesde, setFechaDesde] = useState("");
    const [inputFechaHasta, setFechaHasta] = useState("");
    const [inputOrden, setOrden] = useState("fechaHora-asc");
    const [popupMensaje, setPopupMensaje] = useState('');
    const { toasts, agregarToast, quitarToast } = useToast();

    const {
        medicos,
        servicios,
        cargarServicios,
        turnosDisponibles,
        currentPage,
        totalPaginas,
        cargando,
        mensaje,
        buscarTurnos,
        cambiarPagina,
    } = usePacienteBuscar(pacienteId);

    useEffect(() => {
        cargarServicios(inputTipoServicio);
        setServicioId('');
    }, [inputTipoServicio, cargarServicios]);

    const armarParametrosBusqueda = () => {
        const [ordenCampo, ordenDireccion] = inputOrden.split("-");

        const params = {
            tipoServicio: inputTipoServicio,
            servicioId: inputServicioId,
            ordenCampo,
            ordenDireccion,
        };

        if (inputSede && inputSede.length >= 3) {
            params.sede = inputSede;
        }

        if (inputMedico) {
            params.medicoId = inputMedico;
        }

        if (inputFechaDesde) {
            params.fechaDesde = `${inputFechaDesde}T00:00:00.000Z`;
        }

        if (inputFechaHasta) {
            params.fechaHasta = `${inputFechaHasta}T23:59:59.999Z`;
        }

        return params;
    };

    const manejarBusqueda = async (e) => {
        e.preventDefault();

        if (!inputTipoServicio || !inputServicioId) {
            setPopupMensaje('Seleccioná un tipo de servicio y una especialidad/práctica para buscar.');
            return;
        }

        if (inputFechaDesde && inputFechaHasta && inputFechaDesde > inputFechaHasta) {
            setPopupMensaje("La fecha desde no puede ser mayor que la fecha hasta.");
            return;
        }

        buscarTurnos(armarParametrosBusqueda(), 1);
    };

    const handlePageChange = (page) => {
        cambiarPagina(armarParametrosBusqueda(), page);
    };

    return (
        <section className="paciente-buscar-page" aria-label="Búsqueda de turnos disponibles">
            <h1>Buscar turnos</h1>

            <p>
                Completá los filtros para encontrar turnos disponibles según tus
                necesidades.
            </p>

            <form className="buscar-form" onSubmit={manejarBusqueda}>

                <Select
                    label="Tipo de servicio"
                    value={inputTipoServicio}
                    onChange={e => setTipoServicio(e.target.value)}
                    placeholder="Seleccioná un tipo"
                    options={[
                        { value: "ESPECIALIDAD", label: "Especialidad" },
                        { value: "PRACTICA", label: "Práctica" },
                    ]}
                />

                <Select
                    label="Nombre"
                    value={inputServicioId}
                    onChange={e => setServicioId(e.target.value)}
                    placeholder="Seleccioná una especialidad/práctica"
                    disabled={!inputTipoServicio}
                    options={servicios.map(s => ({ value: s._id, label: s.nombre }))}
                />

                <Select
                    label="Médico"
                    value={inputMedico}
                    onChange={e => setMedico(e.target.value)}
                    placeholder="Todos los médicos"
                    options={medicos.map(m => ({ value: m._id, label: m.nombre }))}
                />

                <Input
                    label="Sede"
                    placeholder="Ej: Palermo"
                    value={inputSede}
                    onChange={e => setSede(e.target.value)}
                />

                <Input
                    label="Fecha desde"
                    type="date"
                    value={inputFechaDesde}
                    onChange={(e) => setFechaDesde(e.target.value)}
                />

                <Input
                    label="Fecha hasta"
                    type="date"
                    value={inputFechaHasta}
                    onChange={(e) => setFechaHasta(e.target.value)}
                />

                <Select
                    label="Ordenar por"
                    value={inputOrden}
                    onChange={(e) => setOrden(e.target.value)}
                    options={[
                        { value: "fechaHora-asc", label: "Fecha más cercana" },
                        { value: "fechaHora-desc", label: "Fecha más lejana" },
                        { value: "costo-asc", label: "Costo mayor a menor" },
                        { value: "costo-desc", label: "Costo menor a mayor" },
                    ]}
                />

                <Button tipo="confirmar" ariaLabel="Buscar turnos" disabled={cargando} type="submit">Buscar</Button>
            </form>

            {cargando &&
                <div className="spinner-wrapper">
                    <Spinner />
                </div>
            }

            {mensaje && (
                <p className="mensaje-vacio" role="status">
                    {mensaje}
                </p>
            )}

            {turnosDisponibles.length > 0 && (
                <div className="resultados" role="list" aria-label="Turnos disponibles">
                    <div className="resultados-header">
                        <h2>Resultados disponibles</h2>
                        <Link to="/carrito" className="ver-carrito-link" aria-label="Ver carrito">
                            Ver carrito
                        </Link>
                    </div>

                    {turnosDisponibles.map((turno) => (
                        <TurnoCard
                            key={turno._id}
                            turno={turno}
                            accion={
                                <Button
                                    tipo="confirmar"
                                    ariaLabel="Preseleccionar turno"
                                    disabled={estaEnCarrito(turno._id)}
                                    onClick={() => {
                                        agregarTurno(turno);
                                        agregarToast( "Turno preseleccionado con éxito", "exito");
                                    }}
                                >
                                    {estaEnCarrito(turno._id) ? "Ya preseleccionado" : "Preseleccionar turno"}
                                </Button>
                            }
                        />
                    ))}

                    <Paginacion
                        currentPage={currentPage}
                        totalPaginas={totalPaginas}
                        onPageChange={handlePageChange}
                    />
                </div>
            )}

            <Popup
                mensaje={popupMensaje}
                onClose={() => setPopupMensaje('')}
            />

            <ToastContainer toasts={toasts} onClose={quitarToast} />

        </section>
    );
}

export default PacienteBuscar;
