import "./Modal.css";

function Modal({ titulo, ariaLabel, onClose, children }) {
    return (
        <div
            className="modal-overlay"
            role="dialog"
            aria-modal="true"
            aria-label={ariaLabel || titulo}
            onClick={onClose}
        >
            <div className="modal" onClick={(e) => e.stopPropagation()}>
                {titulo && (
                    <div className="modal-header">
                        <h3>{titulo}</h3>
                    </div>
                )}

                {children}
            </div>
        </div>
    );
}

export default Modal;