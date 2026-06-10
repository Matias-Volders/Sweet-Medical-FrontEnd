import { useEffect, useMemo, useState } from "react";
import apiClient from "../../api/apiClient";
import { useAuth } from "../../context/AuthContext";
import Paginacion from "../../components/paginacion/Paginacion";
import ServicioBadge from "../../components/badge/ServicioBadge";
import Skeleton from "../../components/skeleton/Skeleton";

function ServiciosMedico() {
    const { usuario } = useAuth();

    const [medico, setMedico] = useState(null);
    const [servicios, setServicios] = useState([]);
    const [busqueda, setBusqueda] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const ITEMS_POR_PAGINA = 6;
    const medicoId = usuario?.perfilId || usuario?.medicoId;

    useEffect(() => {
        const cargarServiciosMedico = async () => {
            if (!medicoId) {
                setError("No se encontró el perfil médico asociado al usuario.");
                setCargando(false);
                return;
            }

            try {
                setCargando(true);
                setError("");

                const response = await apiClient.get(`/medicos/${medicoId}`);

                setMedico(response.data);
                setServicios(response.data.servicios || []);
            } catch (error) {
                console.error("Error al cargar servicios del médico:", error);
                setError("No se pudieron cargar los servicios del médico.");
            } finally {
                setCargando(false);
            }
        };

        cargarServiciosMedico();
    }, [medicoId]);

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
                <div>
                    <h1>Mis servicios</h1>
                    <p>Estos son los servicios que ofrecés como profesional.</p>
                </div>

                {medico && (
                    <div className="medico-servicios-resumen">
                        <span>Médico</span>
                        <strong>{medico.nombre}</strong>
                    </div>
                )}
            </div>

            <div className="servicio-buscador">
                <div className="servicio-buscador-wrapper">
                    <span className="servicio-buscador-icon" aria-hidden="true">🔍</span>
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
        </section>
    );
}

export default ServiciosMedico;