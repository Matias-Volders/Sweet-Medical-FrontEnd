import { useEffect, useState} from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext";
import useDebounce from "../../../hooks/useDebounce";
import apiClient from "../../../utils/apiClient";
import "./PacienteBuscar.css";
import Paginacion from "../../../components/paginacion/Paginacion";
import Button from "../../../components/button/Button";

function PacienteBuscar() {
    const { agregarTurno, estaEnCarrito } = useCarrito();

    // estados
    const [turnosDisponibles, setTurnosDisponibles] = useState([]);
    const [inputEspecialidad, setInputEspecialidad] = useState('');
    const [inputPractica, setInputPractica] = useState('');
    const [inputMedico, setMedico] = useState('')
    const [inputSede, setSede] = useState('')
    const [inputFecha, setFecha] = useState('')
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPaginas, setTotalPaginas] = useState(1);

    const debouncedEspecialidad = useDebounce(inputEspecialidad);
    const debouncedPractica = useDebounce(inputPractica);
    const debouncedSede = useDebounce(inputSede);
    const debouncedMedico = useDebounce(inputMedico);
    const debouncedFecha = useDebounce(inputFecha);

    const buscarTurnos = async (params = {}, page = 1) => {
        const res = await apiClient.get('/turnos/buscar', {
            params: { ...params, estado: 'DISPONIBLE', page, limit: 5 }
        });
        setTurnosDisponibles(res.data.resultados);
        setTotalPaginas(res.data.totalPages);
        setCurrentPage(page);
    };

    useEffect(() => {
        if (!debouncedEspecialidad) return;
        buscarTurnos({nombreServicio: debouncedEspecialidad, tipoServicio: 'ESPECIALIDAD'})
    }, [debouncedEspecialidad]);

    useEffect(() => {
        if (!debouncedPractica) return;
        buscarTurnos({ nombreServicio: debouncedPractica, tipoServicio: 'PRACTICA'})
    }, [debouncedPractica]);

    useEffect(() => {
        if (!debouncedSede) return;
        buscarTurnos({ sede: debouncedSede})
    }, [debouncedSede]);

    useEffect(() => {
        if (!debouncedMedico) return;
        buscarTurnos({ medico: debouncedMedico})
    }, [debouncedMedico]);

    useEffect(() => {
        if (!debouncedFecha) return;
        buscarTurnos({ fechaDesde: debouncedFecha})
    }, [debouncedFecha]);

    const manejarBusqueda = async (e) => {
        e.preventDefault();
        const params = {};
        if (inputEspecialidad) {params.nombreServicio = inputEspecialidad; params.tipoServicio = 'ESPECIALIDAD'; }
        if (inputPractica) {params.nombreServicio = inputPractica; params.tipoServicio = 'PRACTICA'; }
        if (inputSede) { params.sede = inputSede; }
        if (inputMedico) { params.medico = inputMedico; }
        if (inputFecha) { params.fechaDesede = inputFecha; }
        buscarTurnos(params, 1);
    };

    // Handler de cambio de página
    const handlePageChange = (page) => {
        const params = {};
        if (inputEspecialidad) {params.nombreServicio = inputEspecialidad; params.tipoServicio = 'ESPECIALIDAD'; }
        if (inputPractica) {params.nombreServicio = inputPractica; params.tipoServicio = 'PRACTICA'; }
        if (inputSede) { params.sede = inputSede; }
        if (inputMedico) { params.medico = inputMedico; }
        if (inputFecha) { params.fechaDesede = inputFecha; }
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
                    <div className="form-group">
                        <label>Especialidad</label>
                        <input
                            type="text"
                            placeholder="Cardiologìa"
                            value={inputEspecialidad}
                            onChange={e => setInputEspecialidad(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label>Práctica</label>
                        <input
                            type="text"
                            placeholder="Electrocardiograma"
                            value={inputPractica}
                            onChange={e => setInputPractica(e.target.value)}
                        />
                    </div>

                <div className="form-group">
                    <label>Médico</label>
                    <input
                        type="text"
                        placeholder="Nombre del médico"
                        value={inputMedico}
                        onChange={e => setMedico(e.target.value)}
                    />
                </div>

                <div className="form-group">
                    <label>Paciente</label>
                    <input type="text"
                           placeholder="Nombre del médico"
                    />
                </div>

                <div className="form-group">
                    <label>Sede</label>
                    <input
                        type="text" placeholder="Ej: Palermo"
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

            <div className="resultados">
                <div className="resultados-header">
                    <h2>Resultados disponibles</h2>

                    <Link to="/carrito" className="ver-carrito-link">
                        Ver carrito
                    </Link>
                </div>

                {turnosDisponibles.map((turno) => (
                    <div className="turno-card" key={turno.id}>
<<<<<<< HEAD
                        <h3>{turno.servicio?.nombre}</h3>
                        <p><strong>Médico:</strong> {turno.profesional?.nombre}</p>
                        <p><strong>Fecha:</strong> {new Date(turno.fechaHora).toLocaleDateString()}</p>
                        <p><strong>Horario:</strong> {new Date(turno.fechaHora).toLocaleTimeString()}</p>
                        <p><strong>Sede:</strong> {turno.sede}</p>
                        <p><strong>Costo estimado:</strong> ${turno.costo}</p>
                        <button
=======
                        <h3>{turno.servicio}</h3>

                        <p>
                            <strong>Médico:</strong> {turno.medico}
                        </p>

                        <p>
                            <strong>Fecha:</strong> {turno.fecha}
                        </p>

                        <p>
                            <strong>Horario:</strong> {turno.horario}
                        </p>

                        <p>
                            <strong>Sede:</strong> {turno.sede}
                        </p>

                        <p>
                            <strong>Costo estimado:</strong> ${turno.costo}
                        </p>

                        <Button tipo="confirmar"
>>>>>>> 1dba79e6a52b916f303cae512cf96ec5a899b374
                            disabled={estaEnCarrito(turno.id)}
                            onClick={() => agregarTurno(turno)}
                        >
                            {estaEnCarrito(turno.id)
                                ? "Ya preseleccionado"
                                : "Preseleccionar turno"}
                        </Button>
                    </div>
                ))}
                <Paginacion
                    currentPage={currentPage}
                    totalPaginas={totalPaginas}
                    onPageChange={handlePageChange}
                />
            </div>
        </section>
    );
}

export default PacienteBuscar;