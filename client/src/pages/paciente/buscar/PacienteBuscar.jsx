import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext";
import { useAuth } from "../../../context/AuthContext";
import apiClient from "../../../api/apiClient";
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

function PacienteBuscar() {
    const { agregarTurno, estaEnCarrito } = useCarrito();
    const { usuario } = useAuth();

    const [turnosDisponibles, setTurnosDisponibles] = useState([]);
    const [inputTipoServicio, setTipoServicio] = useState('');
    const [inputNombreServicio, setNombreServicio] = useState('');
    const [inputMedico, setMedico] = useState('');
    const [medicos, setMedicos] = useState([]);
    const [inputSede, setSede] = useState('');
    const [inputFechaDesde, setFechaDesde] = useState("");
    const [inputFechaHasta, setFechaHasta] = useState("");
    const [inputOrden, setOrden] = useState("fechaHora-asc");    const [currentPage, setCurrentPage] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [popupMensaje, setPopupMensaje] = useState('');
    const [cargando, setCargando] = useState(false);
    const { toasts, agregarToast, quitarToast } = useToast();

    const ITEMS_POR_PAGINA = 5;
    useEffect(() => {
        apiClient.get('/medicos').then(res => setMedicos(res.data));
    }, []);

    const armarParametrosBusqueda = () => {
        const [ordenCampo, ordenDireccion] = inputOrden.split("-");

        const params = {
            pacienteId: usuario?.perfilId || usuario?.pacienteId,
            tipoServicio: inputTipoServicio,
            nombreServicio: inputNombreServicio,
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
    const buscarTurnos = async (params = {}, page = 1) => {
        setCargando(true);

        try {
            const res = await apiClient.get("/turnos/buscar", {
                params: {
                    ...params,
                    page,
                    limit: ITEMS_POR_PAGINA,
                },
            });

            setTurnosDisponibles(res.data.resultados || []);
            setTotalPaginas(res.data.totalPages || 1);
            setCurrentPage(page);
        } finally {
            setCargando(false);
        }
    };

    const manejarBusqueda = async (e) => {
        e.preventDefault();

        if (!inputTipoServicio || !inputNombreServicio) {
            setPopupMensaje('Seleccioná un tipo de servicio e ingresá un nombre para buscar.');
            return;
        }

        if (inputNombreServicio.length < 3) {
            setPopupMensaje('El nombre debe tener al menos 3 caracteres.');
            return;
        }

        if (inputFechaDesde && inputFechaHasta && inputFechaDesde > inputFechaHasta) {
            setPopupMensaje("La fecha desde no puede ser mayor que la fecha hasta.");
            return;
        }

        const params = armarParametrosBusqueda();

        buscarTurnos(params, 1);
    };
    const handlePageChange = (page) => {
        window.scrollTo({ top: 0, behavior: "smooth" });
        const params = armarParametrosBusqueda();
        buscarTurnos(params, page);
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

                <Input
                    label="Nombre"
                    placeholder="Ej: Cardiología, Electrocardiograma..."
                    value={inputNombreServicio}
                    onChange={e => setNombreServicio(e.target.value)}
                    disabled={!inputTipoServicio}
                    aria-disabled={!inputTipoServicio}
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