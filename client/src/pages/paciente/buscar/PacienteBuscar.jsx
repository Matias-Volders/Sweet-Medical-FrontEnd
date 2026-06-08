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

function PacienteBuscar() {
    const { agregarTurno, estaEnCarrito } = useCarrito();

    // estados
    const [turnosDisponibles, setTurnosDisponibles] = useState([]);
    const [inputTipoServicio, setTipoServicio] = useState('');
    const [inputNombreServicio, setNombreServicio] = useState('');
    const [inputMedico, setMedico] = useState('')
    const [medicos, setMedicos] = useState([]);
    const [inputSede, setSede] = useState('')
    const [inputFecha, setFecha] = useState('')
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);
    const [popupMensaje, setPopupMensaje] = useState('');

    const { usuario } = useAuth();
    useEffect(() => {
        apiClient.get('/medicos').then(res => setMedicos(res.data));
    }, []);

    const buscarTurnos = async (params = {}, page = 1) => {
        const res = await apiClient.get('/turnos/buscar', {
            params: { ...params, pacienteId: usuario?.pacienteId || usuario?._id, estado: 'DISPONIBLE', page, limit: 5 }
        });
        setTurnosDisponibles(res.data.resultados);
        setTotalPaginas(res.data.totalPages);
        setCurrentPage(page);
    };

    const manejarBusqueda = async (e) => {
        e.preventDefault();
        const params = {};

        if (!inputTipoServicio || !inputNombreServicio) {
            setPopupMensaje('Seleccioná un tipo de servicio e ingresá un nombre para buscar.');
            return;
        }

        if (inputNombreServicio.length < 3) {
            setPopupMensaje('El nombre debe tener al menos 3 caracteres.');
            return;
        }
        params.tipoServicio = inputTipoServicio;
        params.nombreServicio = inputNombreServicio;

        if (inputSede && inputSede.length >= 3) { params.sede = inputSede; }
        if (inputMedico) { params.medicoId = inputMedico; }
        if (inputFecha) {
            params.fechaDesde = inputFecha + 'T00:00:00.000Z';
            params.fechaHasta = inputFecha + 'T23:59:59.999Z';
        }
        buscarTurnos(params, 1);
    };

    // Handler de cambio de página
    const handlePageChange = (page) => {
        const params = {};
        if (inputTipoServicio && inputNombreServicio) {
            params.tipoServicio = inputTipoServicio;
            params.nombreServicio = inputNombreServicio;
        }
        if (inputSede) { params.sede = inputSede; }
        if (inputMedico) { params.medicoId = inputMedico; }
        if (inputFecha) {
            params.fechaDesde = inputFecha + 'T00:00:00.000Z';
            params.fechaHasta = inputFecha + 'T23:59:59.999Z';
        }
        buscarTurnos(params, page);
    }

    return (
        <section className="paciente-buscar-page">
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

                <div className="form-group">
                    <label>Nombre</label>
                    <input
                        type="text"
                        placeholder="Ej: Cardiología, Electrocardiograma..."
                        value={inputNombreServicio}
                        onChange={e => setNombreServicio(e.target.value)}
                        disabled={!inputTipoServicio}
                    />
                </div>

                <Select
                    label="Médico"
                    value={inputMedico}
                    onChange={e => setMedico(e.target.value)}
                    placeholder="Todos los médicos"
                    options={medicos.map(m => ({ value: m._id, label: m.nombre }))}
                />

                <div className="form-group">
                    <label>Sede</label>
                    <input
                        type="text"
                        placeholder="Ej: Palermo"
                        value={inputSede}
                        onChange={e => setSede(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Fecha</label>
                    <input
                        type="date"
                        value={inputFecha}
                        onChange={e => setFecha(e.target.value)}
                    />
                </div>

                <Button tipo="confirmar">Buscar</Button>
            </form>

            {turnosDisponibles.length > 0 && (
                <div className="resultados">
                    <div className="resultados-header">
                        <h2>Resultados disponibles</h2>
                        <Link to="/carrito" className="ver-carrito-link" aria-label="Ver carrito">
                            Ver carrito
                        </Link>
                    </div>

                    {turnosDisponibles.map((turno) => (
                        <div className="turno-card" key={turno._id}>
                            <h3>{turno.servicio?.nombre}</h3>
                            <p><strong>Médico:</strong> {turno.profesional?.nombre}</p>
                            <p><strong>Fecha:</strong> {new Date(turno.fechaHora).toLocaleDateString()}</p>
                            <p><strong>Horario:</strong> {new Date(turno.fechaHora).toLocaleTimeString()}</p>
                            <p><strong>Sede:</strong> {turno.sede}</p>
                            <p><strong>Costo estimado:</strong> ${turno.costo}</p>

                            <Button
                                tipo="confirmar"
                                disabled={estaEnCarrito(turno._id)}
                                onClick={() => agregarTurno(turno)}
                            >
                                {estaEnCarrito(turno._id) ? "Ya preseleccionado" : "Preseleccionar turno"}
                            </Button>
                        </div>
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
        </section>
    );
}

export default PacienteBuscar;