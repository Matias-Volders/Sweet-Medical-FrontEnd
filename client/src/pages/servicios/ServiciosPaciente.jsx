import { useState } from "react";
import "./VerServicios.css";
import Paginacion from "../../components/paginacion/Paginacion";
import Button from "../../components/button/Button";
import ServicioBadge from "../../components/badge/ServicioBadge";
import Skeleton from "../../components/skeleton/Skeleton";
import { useServiciosPaciente } from "../../hooks/useServiciosPaciente";

function ServiciosPaciente() {
    const { especialidades, practicas, medicoPorServicio, cargando, error } = useServiciosPaciente();

    const [busqueda, setBusqueda] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [servicioSeleccionado, setServicioSeleccionado] = useState(null);

    const ITEMS_POR_PAGINA = 6;

    const todosServicios = [...especialidades, ...practicas].filter(s => s.activo !== false);

    const serviciosFiltrados = todosServicios.filter(s =>
        s.nombre?.toLowerCase().includes(busqueda.toLowerCase())
    );

    const serviciosPaginados = serviciosFiltrados.slice(
        (currentPage - 1) * ITEMS_POR_PAGINA,
        currentPage * ITEMS_POR_PAGINA
    );

    const totalPaginas = Math.ceil(serviciosFiltrados.length / ITEMS_POR_PAGINA);

    return (
        <section className="servicio-page" aria-label="Servicios disponibles">
            <h1>Servicios Disponibles</h1>

            <div className="servicio-buscador">
                <div className="servicio-buscador-wrapper">
                    <input
                        type="text"
                        placeholder="Buscar servicio..."
                        value={busqueda}
                        aria-label="Buscar servicio por nombre"
                        onChange={e => {
                            setBusqueda(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            {error && <div className="servicio-alert error" role="alert" aria-live="assertive">{error}</div>}

            {!cargando && !error && serviciosPaginados.length === 0 && (
                <div className="servicio-empty" role="status" aria-live="polite">
                    No se encontraron servicios disponibles.
                </div>
            )}

            {cargando ? (
                <div className="servicio-grid" aria-busy="true" aria-live="polite">
                    {[1,2,3,4,5,6].map(i => <Skeleton key={i} />)}
                </div>
            ) : (
                <div className="servicio-grid">
                    {serviciosPaginados.map(servicio => (
                        <div className="servicio-card" key={servicio._id}>
                            <div className="servicio-card-header">
                                <h3>{servicio.nombre}</h3>
                                <ServicioBadge tipo={servicio.tipo} nombre={servicio.tipo}/>
                            </div>

                            <p>Duración: {servicio.duracionMinutos} min</p>
                            <p>Precio: ${servicio.precioBase}</p>

                            <Button ariaLabel="Ver médicos disponibles para este servicio" tipo="confirmar"
                                    onClick={() => setServicioSeleccionado(servicio)}>
                                Ver médicos
                            </Button>
                        </div>
                    ))}
                </div>
            )}
            {!cargando && (<Paginacion
                currentPage={currentPage}
                totalPaginas={totalPaginas}
                onPageChange={setCurrentPage}
            />
            )}

            {servicioSeleccionado && (
                <div className="modal-overlay" role="dialog" aria-modal="true" aria-label={`Médicos disponibles para ${servicioSeleccionado?.nombre}`} onClick={() => setServicioSeleccionado(null)}>
                    <div className="modal" onClick={e => e.stopPropagation()}>
                        <div className="modal-header">
                            <h3>{servicioSeleccionado.nombre}</h3>
                            <ServicioBadge
                                tipo={servicioSeleccionado.tipo}
                                nombre={servicioSeleccionado.tipo}
                            />
                        </div>

                        <p className="modal-subtitulo">Médicos disponibles</p>

                        {(medicoPorServicio[servicioSeleccionado._id] || []).length === 0 ? (
                            <p className="modal-sin-medicos">Sin médicos asignados</p>
                        ) : (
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
                            <Button tipo="cancelar" ariaLabel="Cerrar listado de médicos" onClick={() => setServicioSeleccionado(null)}>
                                Cerrar
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </section>
    );
}


export default ServiciosPaciente;
