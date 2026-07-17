import Modal from "../modal/Modal";
import Button from "../button/Button";

function ModalConfirmacion({
    titulo = "Confirmar acción",
    mensaje,
    onConfirmar,
    onClose,
    disabled,
    textoConfirmar = "Confirmar",
    tipoConfirmar = "confirmar",
}) {
    return (
        <Modal titulo={titulo} onClose={onClose}>
            <p>{mensaje}</p>

            <div className="acciones">
                <Button
                    tipo={tipoConfirmar}
                    type="button"
                    ariaLabel={textoConfirmar}
                    onClick={onConfirmar}
                    disabled={disabled}
                >
                    {textoConfirmar}
                </Button>

                <Button
                    tipo="simple"
                    type="button"
                    ariaLabel="Cancelar"
                    onClick={onClose}
                    disabled={disabled}
                >
                    Cancelar
                </Button>
            </div>
        </Modal>
    );
}

export default ModalConfirmacion;