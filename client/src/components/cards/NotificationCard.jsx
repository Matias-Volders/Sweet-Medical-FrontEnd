import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";
import "./NotificationCard.css";

function NotificationCard({
    mensaje,
    tipo,
    remitente,
    fechaCreacion,
    leida,
    onMarcarLeida,
}) {
    const [expandida, setExpandida] = useState(false);
    const [marcando, setMarcando] = useState(false);

    const fecha = new Date(fechaCreacion).toLocaleString();

    const handleMarcarLeida = (e) => {
        e.stopPropagation();

        if (!leida && !marcando && onMarcarLeida) {
            setMarcando(true);
            setTimeout(() => {
                onMarcarLeida();
            }, 600);
        }
    };

    return (
        <article
            className={`notification-card ${
                leida ? "notification-card-leida" : "notification-card-noLeida"
            }`}
            aria-label={`Notificación de ${remitente}: ${mensaje}`}
            aria-live={!leida ? "polite" : undefined}
        >
            <button
                type="button"
                className="notification-summary"
                onClick={() => setExpandida((prev) => !prev)}
                aria-expanded={expandida}
                aria-controls={undefined}
            >
                <span className="notification-type" aria-hidden="true">
                    {tipo}
                </span>

                <span className="notification-fecha-resumen">
                    {fecha}
                </span>

                <button
                    type="button"
                    className={`notification-check ${leida || marcando ? "notification-check-marcada" : ""}`}
                    onClick={handleMarcarLeida}
                    disabled={leida || marcando}
                    aria-label={leida ? "Notificación leída" : "Marcar como leída"}
                    title={leida ? "Notificación leída" : "Marcar como leída"}
                >
                    {(leida || marcando) && <Check size={14} strokeWidth={3} aria-hidden="true" />}
                </button>

                <ChevronDown
                    size={20}
                    className={`notification-chevron ${expandida ? "notification-chevron-abierta" : ""}`}
                    aria-hidden="true"
                />
            </button>

            {expandida && (
                <div className="notification-detalle">
                    <p className="notification-message">
                        {mensaje}
                    </p>

                    <div className="notification-footer">
                        <span>Remitente: {remitente}</span>
                        <span aria-label={`Fecha: ${fecha}`}>{fecha}</span>
                    </div>
                </div>
            )}
        </article>
    );
}

export default NotificationCard;