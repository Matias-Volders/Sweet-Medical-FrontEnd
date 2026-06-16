import "./Popup.css";
import Button from "../button/Button";

const Popup = ({ mensaje, onClose }) => {
    if (!mensaje) return null;

    return (
        <div className="popup-overlay" role="dialog" aria-modal="true" aria-label={mensaje}>
            <div className="popup-contenido">
                <p>{mensaje}</p>
                <Button onClick={onClose} ariaLabel="Cerrar mensaje">Cerrar</Button>
            </div>
        </div>
    );
};

export default Popup;