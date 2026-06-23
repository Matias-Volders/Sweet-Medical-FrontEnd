
import Button from "../button/Button";
import "./Toast.css";
import {useAutoClose} from "../../hooks/useAutoClose";

function Toast ({ mensaje, tipo = "exito", duracion = 3000, onClose}) {
    const { visible, cerrar } = useAutoClose(duracion, onClose);

    if (!visible) return null;

    return (
        <div className={`toast toast--${tipo}`} role="alert" aria-live="polite">
            <span className="toast-mensaje">{mensaje}</span>
            <Button
                className="toast-cerrar"
                onClick={ cerrar }
                ariaLabel="Cerrar notificacion"
            >
                X
            </Button>
        </div>
    );
}

export default Toast;