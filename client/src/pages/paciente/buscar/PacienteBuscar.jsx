import { useEffect, useState} from "react";
import { Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext";
import apiClient from "../../../utils/apiClient";
import "./PacienteBuscar.css";

function PacienteBuscar() {
    const { agregarTurno, estaEnCarrito } = useCarrito();
    const [turnos, setTurnos] = useState([]);
    const [especialidades, setEspecialidades] = useState([]);
    const [practicas, setPracticas] = useState([]);
    const [filtros, setFiltros] = useState({
        servicioId: '',
        fecha: '',
    });

    useEffect(() => {
        apiClient.get('servicios?tipo=ESPECIALIDAD').then(r => setEspecialidades(r.data));
        apiClient.get('servicios?tipo=PRACTICA').then(r => setPracticas(r.data));
    }, []);

    const manejarBusqueda = (e) => {
        e.preventDefault();
        const res = await apiClient.get('/turnos/disponibles', { params: filtros });
    };

    return (
        <section className="paciente-buscar-page">
            <h1>Buscar turnos</h1>

            <p>
                Completá los filtros para encontrar turnos disponibles según tus
                necesidades.
            </p>

            <form className="buscar-form" onSubmit={manejarBusqueda}>
                <form className="buscar-form" onSubmit={manejarBusqueda}>
                    <div className="form-group">
                        <label>Especialidad</label>
                        <select onChange={e => setFiltros({ ...filtros, servicioId: e.target.value })}>
                            <option value="">Selecciona una especialidad</option>
                            {especialidades.map(s => (
                                <option key={s.id} value={s.id}>{s.nombre}</option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Práctica</label>
                        <select onChange={e => setFiltros({ ...filtros, servicioId: e.target.value })}>
                            <option value="">Selecciona una práctica</option>
                            {practicas.map(s => (
                                <option key={s.id} value={s.id}>{s.nombre}</option>
                            ))}
                        </select>
                    </div>

                <div className="form-group">
                    <label>Médico</label>
                    <input type="text" placeholder="Nombre del médico" />
                </div>

                <div className="form-group">
                    <label>Sede</label>
                    <input type="text" placeholder="Ej: Palermo" />
                </div>

                <div className="form-group">
                    <label>Fecha</label>
                    <input type="date" />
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