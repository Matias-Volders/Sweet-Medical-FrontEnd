import Toast from "./Toast";
import "./Toast.css";

function ToastContainer({ toasts, onClose}) {
    return (
        <div className="toast-container">
            {toasts.map((t) => (
                <Toast
                    key={t.id}
                    mensaje={t.mensaje}
                    tipo={t.tipo}
                    onClose={() => onClose(t.id)}
                    />
            ))}
        </div>
    );
}

export default ToastContainer