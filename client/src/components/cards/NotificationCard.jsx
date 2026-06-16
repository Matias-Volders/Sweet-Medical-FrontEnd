import "./NotificationCard.css";

function NotificationCard({
    mensaje,
    tipo,
    remitente,
    fechaCreacion,
    leida
}) {
    return (
        <article
            role="listitem"
            className={`notification-card ${
                leida ? "notification-card-leida" : "notification-card-noLeida"
            }`}
            aria-label={`Notificación de ${remitente}: ${mensaje}`}
            aria-live={!leida ? "polite" : undefined} // si la notificación no fue leída, la anuncia el lector
        >
            <div className="notification-header">
                <span className="notification-type" aria-hidden="true">
                    {tipo}
                </span>

                {!leida && (
                    <span className="notification-badge" aria-label="Notificación no leída">
                        Nueva
                    </span>
                )}
            </div>

            <p className="notification-message">
                {mensaje}
            </p>

            <div className="notification-footer">
                <span>
                    Remitente: {remitente}
                </span>

                <span aria-label={`Fecha: ${new Date(fechaCreacion).toLocaleString()}`}>
                    {new Date(fechaCreacion).toLocaleString()}
                </span>
            </div>
        </article>
    );
}

export default NotificationCard;