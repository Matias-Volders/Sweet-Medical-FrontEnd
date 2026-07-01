import { useState } from "react";
import "./Notificaciones.css";
import NotificationCard from "../../components/cards/NotificationCard";
import Skeleton from "../../components/skeleton/Skeleton";
import Button from "../../components/button/Button";
import { useAuth } from "../../context/AuthContext";
import { useNotificaciones } from "../../hooks/useNotificaciones";
import { useNotificacionesContext } from "../../context/NotificacionesContext";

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

function Notificaciones() {
    const { usuario } = useAuth();
    const { noLeidas, leidas, cargando, error, marcarComoLeida } = useNotificaciones(usuario?.id);
    const { decrementarNoLeidas } = useNotificacionesContext();
    const [tab, setTab] = useState("no-leidas");

    const notificacionesAMostrar = tab === "no-leidas" ? noLeidas : leidas;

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
                <div className="notificaciones-lista" role="list" aria-label="Listado de notificaciones">
                    {notificacionesAMostrar.map((notificacion) => (
                        <div key={notificacion._id} role="listitem">
                            <NotificationCard
                                mensaje={notificacion.mensaje}
                                tipo={TIPO_LABELS[notificacion.tipo] || notificacion.tipo}
                                remitente="Sistema"
                                fechaCreacion={notificacion.createdAt}
                                leida={notificacion.leida}
                                onMarcarLeida={() => {
                                    marcarComoLeida(notificacion._id);
                                    decrementarNoLeidas();
                                }}
                            />
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
}

export default Notificaciones;