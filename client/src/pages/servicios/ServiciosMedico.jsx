import { useMemo, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import Paginacion from "../../components/paginacion/Paginacion";
import ServicioBadge from "../../components/badge/ServicioBadge";
import Skeleton from "../../components/skeleton/Skeleton";
import Modal from "../../components/modal/Modal";
import Button from "../../components/button/Button";
import Spinner from "../../components/spinner/Spinner";
import {useToast} from "../../hooks/useToast";
import ToastContainer from "../../components/toasts/ToastContainer";
import { useServiciosMedico } from "../../hooks/useServiciosMedico";

function ServiciosMedico() {
    const { usuario } = useAuth();
    const medicoId = usuario?.perfilId || usuario?.medicoId;

    const [busqueda, setBusqueda] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const {toasts, agregarToast, quitarToast} = useToast();

    const {
        servicios,
        catalogo,
        cargando,
        cargandoCatalogo,
        cargandoAccion,
        error,
        modalAbierto,
        servicioSeleccionado,
        setServicioSeleccionado,
        abrirModal,
        cerrarModal,
        handleAgregarServicio,
        handleRemoverServicio,
    } = useServiciosMedico(medicoId, agregarToast);

    const ITEMS_POR_PAGINA = 6;

    const serviciosFiltrados = useMemo(() => {
        return servicios.filter(servicio =>
            servicio.nombre?.toLowerCase().includes(busqueda.toLowerCase())
        );
    }, [servicios, busqueda]);

    const serviciosPaginados = serviciosFiltrados.slice(
        (currentPage - 1) * ITEMS_POR_PAGINA,
        currentPage * ITEMS_POR_PAGINA
    );

    const totalPaginas = Math.ceil(serviciosFiltrados.length / ITEMS_POR_PAGINA);

    return (
        <section className="servicio-page" aria-label="Mis servicios médicos">
            <div className="medico-servicios-header">
                <h1>Mis servicios</h1>
                <Button tipo="confirmar" onClick={abrirModal} ariaLabel="Agregar servicio">
                    + Agregar servicio
                </Button>
            </div>

            <div className="servicio-buscador">
                <div className="servicio-buscador-wrapper">
                    <input
                        type="text"
                        placeholder="Buscar entre mis servicios..."
                        value={busqueda}
                        aria-label="Buscar entre mis servicios"
                        onChange={(e) => {
                            setBusqueda(e.target.value);
                            setCurrentPage(1);
                        }}
                    />
                </div>
            </div>

            {error && <div className="servicio-alert error" role="alert" aria-live="assertive">{error}</div>}

            {!cargando && !error && serviciosFiltrados.length === 0 && (
                <div className="servicio-empty" role="status" aria-live="polite">
                    Todavía no tenés servicios asociados.
                </div>
            )}

            {cargando ? (
                <div className="servicio-grid" aria-busy="true" aria-live="polite">
                    {[1,2,3,4,5,6].map(i => <Skeleton key={i} />)}
                </div>
            ) : (
            <div className="servicio-grid">
                {serviciosPaginados.map(servicio => (
                    <article className="servicio-card medico-servicio-card" key={servicio._id}>
                        <div className="servicio-card-header">
                            <h3>{servicio.nombre}</h3>
                            <ServicioBadge tipo={servicio.tipo} nombre={servicio.tipo} />
                        </div>

                        <p>
                            <strong>Tipo:</strong>{" "}
                            {servicio.tipo === "ESPECIALIDAD" ? "Especialidad" : "Práctica"}
                        </p>

                        <p>
                            <strong>Duración:</strong> {servicio.duracionMinutos} min
                        </p>

                        <p>
                            <strong>Precio base:</strong> ${servicio.precioBase}
                        </p>

                        <p>
                            <strong>Estado:</strong>{" "}
                            {servicio.activo === false ? "Inactivo" : "Activo"}
                        </p>
                        <Button
                            tipo="cancelar"
                            onClick={() => handleRemoverServicio(servicio._id)}
                            ariaLabel={`Quitar servicio ${servicio.nombre}`}
                            disabled={cargandoAccion}
                        >
                            Quitar
                        </Button>
                    </article>
                ))}
            </div>
        )}
            {!cargando && (
            <Paginacion
                currentPage={currentPage}
                totalPaginas={totalPaginas}
                onPageChange={setCurrentPage}
            />
            )}

            {modalAbierto && (
                <Modal
                    titulo="Agregar servicio"
                    onClose={cerrarModal}
                >
                    {cargandoCatalogo ? (
                        <Spinner size={30} />
                    ) : catalogo.length === 0 ? (
                            <p>No hay servicios disponibles para agregar.</p>
                        ) : (
                            <select
                                value={servicioSeleccionado}
                                onChange={(e) => setServicioSeleccionado(e.target.value)}
                                aria-label="Seleccionar servicio"
                            >
                            <option value="">Seleccioná un servicio</option>
                            {catalogo.map(s => (
                                <option key={s._id} value={s._id}>
                                    {s.nombre} ({s.tipo === "ESPECIALIDAD" ? "Especialidad" : "Practica"})
                                </option>
                            ))}
                        </select>
                    )}

                    <div className="modal-actions">
                        <Button tipo="simple" onClick={cerrarModal}>Cancelar</Button>
                        <Button
                            tipo="confirmar"
                            onClick={handleAgregarServicio}
                            disabled={!servicioSeleccionado || cargandoAccion}
                            ariaLabel="Confirmar agregar servicio"
                        >
                            {cargandoAccion ? "Agregando..." : "Agregar"}
                        </Button>
                    </div>
                </Modal>
            )}
            <ToastContainer toasts={toasts} onClose={quitarToast} />
        </section>
    );
}

export default ServiciosMedico;
