import { useEffect, useState} from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext";
import useDebounce from "../../../hooks/useDebounce";
import apiClient from "../../../utils/apiClient";
import "./PacienteBuscar.css";

function PacienteBuscar() {
    const { agregarTurno, estaEnCarrito } = useCarrito();
    const [turnosDisponibles, setTurnosDisponibles] = useState([]);
    const [inputEspecialidad, setInputEspecialidad] = useState('');
    const [inputPractica, setInputPractica] = useState('');
    const [inputMedico, setMedico] = useState('')
    const [inputSede, setSede] = useState('')
    const [inputFecha, setFecha] = useState('')

    const debouncedEspecialidad = useDebounce(inputEspecialidad);
    const debouncedPractica = useDebounce(inputPractica);
    const debouncedSede = useDebounce(inputSede);
    const debouncedMedico = useDebounce(inputMedico);
    const debouncedFecha = useDebounce(inputFecha);

    const buscarTurnos = async (params = {}) => {
        const res = await apiClient.get('/turnos/buscar', {
            params: { ...params, estado: 'DISPONIBLE' }
        });
        setTurnosDisponibles(res.data.resultados);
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
        buscarTurnos(params);
    };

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

                <button type="submit">Buscar</button>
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
                        <h3>{turno.servicio?.nombre}</h3>
                        <p><strong>Médico:</strong> {turno.profesional?.nombre}</p>
                        <p><strong>Fecha:</strong> {new Date(turno.fechaHora).toLocaleDateString()}</p>
                        <p><strong>Horario:</strong> {new Date(turno.fechaHora).toLocaleTimeString()}</p>
                        <p><strong>Sede:</strong> {turno.sede}</p>
                        <p><strong>Costo estimado:</strong> ${turno.costo}</p>
                        <button
                            disabled={estaEnCarrito(turno.id)}
                            onClick={() => agregarTurno(turno)}
                        >
                            {estaEnCarrito(turno.id)
                                ? "Ya preseleccionado"
                                : "Preseleccionar turno"}
                        </button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default PacienteBuscar;