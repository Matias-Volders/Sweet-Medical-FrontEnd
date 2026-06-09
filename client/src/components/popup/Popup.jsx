import "./Popup.css";
import Button from "../button/Button";

const Popup = ({ mensaje, onClose }) => {
    if (!mensaje) return null;

    return (
        <div className="popup-overlay">
            <div className="popup-contenido">
                <p>{mensaje}</p>
                <Button onClick={onClose}>Cerrar</Button>
            </div>
        </div>
    );
};

export default Popup;