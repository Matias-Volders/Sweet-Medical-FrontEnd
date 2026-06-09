import { useEffect, useState } from 'react';
import apiClient from '../../api/apiClient';
import './VerServicios.css'
import Paginacion from "../../components/paginacion/Paginacion";
import Button from "../../components/button/Button";

function VerServicios() {
    const [especialidades, setEspecialidades] = useState([]);
    const [practicas, setPracticas] = useState([]);
    const [medicoPorServicio, setMedicoPorServicio] = useState({});
    const [busqueda, setBusqueda] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [servicioSeleccionado, setServicioSeleccionado] = useState(null);

    const ITEMS_POR_PAGINA=4;

    const todosServicios = [...especialidades, ...practicas].filter(s => s.activo);
    const filtrar = (servicios) =>
        servicios.filter(s => s.nombre.toLowerCase().includes(busqueda.toLowerCase()));
    const serviciosFiltrados = filtrar(todosServicios);
    const serviciosPaginados = serviciosFiltrados.slice(
        (currentPage - 1) * ITEMS_POR_PAGINA,
        currentPage * ITEMS_POR_PAGINA
    );
    const totalPaginas = Math.ceil(serviciosFiltrados.length / ITEMS_POR_PAGINA);


    useEffect(() => {
        apiClient.get('/servicios?tipo=ESPECIALIDAD').then(r => setEspecialidades(r.data));
        apiClient.get('/servicios?tipo=PRACTICA').then(r => setPracticas(r.data));
    }, []);

    useEffect(() => {
        const servicios = [...especialidades, ...practicas];
        servicios.forEach(servicio => {
            apiClient.get(`/medicos?servicioId=${servicio._id}`).then(r => {
                setMedicoPorServicio(prev => ({ ...prev, [servicio._id]: r.data }));
            });
        });
    }, [especialidades, practicas]);

    return (
        <section className="servicio-page">
            <h1>Servicios Disponibles</h1>
            <div className="servicio-buscador">
                <div className="servicio-buscador-wrapper">
                    <span className="servicio-buscador-icon">🔍</span>
                    <input
                        type="text"
                        placeholder="Buscar servicio..."
                        value = { busqueda }
                        onChange={e => { setBusqueda(e.target.value); setCurrentPage(1); }}
                    />
                </div>
            </div>
            <div className="servicio-grid">
                {serviciosPaginados.map(servicio => (
                    <div className="servicio-card" key={servicio._id}>
                        <div className="servicio-card-header">
                            <h3>{servicio.nombre}</h3>
                            <span className={`servicio-badge ${servicio.tipo === 'ESPECIALIDAD' ? 'badge-especialidad' : 'badge-practica'}`}>
                                {servicio.tipo}
                            </span>
                        </div>
                        <p>Duración: {servicio.duracionMinutos} min</p>
                        <p>Precio: ${servicio.precioBase}</p>
                        <Button tipo="confirmar" onClick={() => setServicioSeleccionado(servicio)}>
                            Ver médicos
                        </Button>
                    </div>
                ))}

            </div>
            <Paginacion
                currentPage={currentPage}
                totalPaginas={totalPaginas}
                onPageChange={setCurrentPage}
            />

            {servicioSeleccionado && (
                <div className="modal-overlay" onClick={() => setServicioSeleccionado(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{servicioSeleccionado.nombre}</h3>
                            <span className={`servicio-badge ${servicioSeleccionado.tipo === 'ESPECIALIDAD' ? 'badge-especialidad' : 'badge-practica'}`}>
                                    {servicioSeleccionado.tipo}
                            </span>
                        </div>
                        <p className="modal-subtitulo">Médicos disponibles</p>
                        {(medicoPorServicio[servicioSeleccionado._id] || []).length === 0 ? (
                            <p className="modal-sin-medicos">Sin médicos asignados</p>
                        ): (
                            <ul className="modal-medicos">
                                {(medicoPorServicio[servicioSeleccionado._id] || []).map(medico => (
                                    <li key={medico._id}>
                                        <span>{medico.nombre}</span>
                                        <span className="modal-matricula">{medico.matricula}</span>
                                    </li>
                                ))}
                            </ul>
                        )}
                        <div className="modal-footer">
                            <Button tipo="cancelar" onClick={() => setServicioSeleccionado(null)}>
                                Cerrar
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    )
}

export default VerServicios;