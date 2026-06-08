import "./Popup.css";

const Popup = ({ mensaje, onClose }) => {
    if (!mensaje) return null;

    return (
        <div className="popup-overlay">
            <div className="popup-contenido">
                <p>{mensaje}</p>
                <button onClick={onClose}>Cerrar</button>
            </div>
        </div>
    );
};

export default Popup;