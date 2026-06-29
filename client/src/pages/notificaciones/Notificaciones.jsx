import { useState } from "react";
import "./Notificaciones.css";
import NotificationCard from "../../components/cards/NotificationCard";
import Skeleton from "../../components/skeleton/Skeleton";
import Button from "../../components/button/Button";
import { useAuth } from "../../context/AuthContext";
import {useEffect} from "react";
import { useNotificaciones } from "../../hooks/useNotificaciones";
import Paginacion from "../../components/paginacion/Paginacion";

const TIPO_LABELS = {
    TURNO_RESERVADO: "Turno reservado",
    TURNO_ACEPTADO: "Turno aceptado",
    TURNO_CANCELADO: "Turno cancelado",
    TURNO_REALIZADO: "Turno realizado",
    PROPUESTA_CAMBIO: "Propuesta de cambio",
    PROPUESTA_ACEPTADA: "Propuesta aceptada",
    PROPUESTA_RECHAZADA: "Propuesta rechazada",
    RECORDATORIO: "Recordatorio",
};
const PAGE_SIZE = 5;

function Notificaciones() {
    const { usuario } = useAuth();
    const { noLeidas, leidas, cargando, error, marcarComoLeida } = useNotificaciones(usuario?.id);
    const [tab, setTab] = useState("no-leidas");

    const [paginasNoLeidas, setPaginasNoLeidas] = useState(1);
    const [paginaLeidas, setPaginaLeidas] = useState(1);

    const paginaActual = tab === "no-leidas" ? paginasNoLeidas : paginaLeidas
    const setPaginaActual = tab === "no-leidas" ? setPaginasNoLeidas : setPaginaLeidas

    const listaCompleta = tab === "no-leidas" ? noLeidas : leidas;
    const totalPaginas = Math.max(1, Math.ceil(listaCompleta.length / PAGE_SIZE));

    const notificacionesAMostrar = listaCompleta.slice(
        (paginaActual - 1) * PAGE_SIZE,
        paginaActual * PAGE_SIZE
    );

    useEffect(() => {
        const total = Math.max(1, Math.ceil(noLeidas.length / PAGE_SIZE));
        if (paginasNoLeidas > total) setPaginasNoLeidas(total);
    }, [noLeidas.length, paginasNoLeidas]);

    return (
        <section className="notificaciones-page" aria-label="Centro de notificaciones">
            <h1>Notificaciones</h1>

            <p className="notificaciones-description">
                Consultá todas las notificaciones relacionadas con tus turnos,
                modificaciones, cancelaciones y recordatorios.
            </p>

            <div className="notificaciones-tabs" role="tablist" aria-label="Filtro de notificaciones">
                <Button
                    tipo={tab === "no-leidas" ? "confirmar" : "simple"}
                    ariaLabel="Ver notificaciones no leídas"
                    onClick={() => setTab("no-leidas")}
                >
                    No leídas ({noLeidas.length})
                </Button>

                <Button
                    tipo={tab === "leidas" ? "confirmar" : "simple"}
                    ariaLabel="Ver notificaciones leídas"
                    onClick={() => setTab("leidas")}
                >
                    Leídas ({leidas.length})
                </Button>
            </div>

            {error && (
                <div className="notificaciones-alert" role="alert" aria-live="assertive">
                    {error}
                </div>
            )}

            {cargando ? (
                <div className="notificaciones-lista" aria-busy="true" aria-live="polite">
                    {[1, 2, 3].map((i) => <Skeleton key={i} />)}
                </div>
            ) : notificacionesAMostrar.length === 0 ? (
                <div className="notificaciones-empty" role="status" aria-live="polite">
                    {tab === "no-leidas"
                        ? "No tenés notificaciones sin leer."
                        : "Todavía no leíste ninguna notificación."}
                </div>
            ) : (
                <>
                <div className="notificaciones-lista" role="list" aria-label="Listado de notificaciones">
                    {notificacionesAMostrar.map((notificacion) => (
                        <button
                            key={notificacion._id}
                            className="notificacion-item-trigger"
                            onClick={() => tab === "no-leidas" && marcarComoLeida(notificacion._id)}
                            disabled={tab !== "no-leidas"}
                            aria-label={tab === "no-leidas" ? "Marcar como leída" : undefined}
                        >
                            <NotificationCard
                                mensaje={notificacion.mensaje}
                                tipo={TIPO_LABELS[notificacion.tipo] || notificacion.tipo}
                                remitente="Sistema"
                                fechaCreacion={notificacion.createdAt}
                                leida={notificacion.leida}
                            />
                        </button>
                    ))}
                </div>
            {totalPaginas > 1 && (
                    <Paginacion
                        currentPage={paginaActual}
                        totalPaginas={totalPaginas}
                        onPageChange={setPaginaActual}
                    />
                )}
            </>
        )}
        </section>
    );
}

export default Notificaciones;