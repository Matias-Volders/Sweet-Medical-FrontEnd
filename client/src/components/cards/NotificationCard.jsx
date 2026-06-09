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
            className={`notification-card ${
                leida ? "notification-card-leida" : "notification-card-noLeida"
            }`}
        >
            <div className="notification-header">
                <span className="notification-type">
                    {tipo}
                </span>

                {!leida && (
                    <span className="notification-badge">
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

                <span>
                    {new Date(fechaCreacion).toLocaleString()}
                </span>
            </div>
        </article>
    );
}

export default NotificationCard;