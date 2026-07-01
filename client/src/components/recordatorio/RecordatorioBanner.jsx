import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { obtenerNotificacionesNoLeidas } from "../../api/notificacionesApi";
import Button from "../button/Button";
import "./RecordatorioBanner.css";

function RecordatorioBanner() {
    const { usuario } = useAuth();
    const [cantidad, setCantidad] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        if (!usuario?.id) return;

        obtenerNotificacionesNoLeidas(usuario.id)
            .then((notifs) =>
                setCantidad(notifs.filter((n) => n.tipo === "RECORDATORIO").length)
            )
            .catch(() => {});
    }, [usuario?.id]);

    if (!visible || cantidad === 0) return null;

    return (
        <div className="recordatorio-banner" role="alert" aria-live="polite">
            <span>
                🔔 Tenés <strong>{cantidad} turno{cantidad > 1 ? "s" : ""}</strong> mañana.{" "}
                <a href="/notificaciones" className="recordatorio-link">
                    Ver recordatorio{cantidad > 1 ? "s" : ""}
                </a>
            </span>
            <Button
                tipo="simple"
                onClick={() => setVisible(false)}
                aria-label="Cerrar aviso de recordatorio"
            >
                ✕
            </Button>
        </div>
    );
}

export default RecordatorioBanner;