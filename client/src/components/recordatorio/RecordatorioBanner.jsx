import { useState } from "react";
import { useNotificacionesContext } from "../../context/NotificacionesContext";
import Button from "../button/Button";
import "./RecordatorioBanner.css";

function RecordatorioBanner() {
    const { noLeidas } = useNotificacionesContext();

    const cantidad = noLeidas.filter((n) => n.tipo === "RECORDATORIO").length;

    const [visible, setVisible] = useState(
        () => sessionStorage.getItem("recordatorio-cerrado") !== "true"
    );

    const handleCerrar = () => {
        sessionStorage.setItem("recordatorio-cerrado", "true");
        setVisible(false);
    };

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
                onClick={handleCerrar}
                ariaLabel="Cerrar aviso de recordatorio"
            >
                ✕
            </Button>
        </div>
    );
}

export default RecordatorioBanner;