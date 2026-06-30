import { useState } from "react";
import Modal from "../modal/Modal";
import Input from "../input/Input";
import Button from "../button/Button";

function FormularioCancelacion({ onConfirmar, onClose, disabled }) {
    const [motivo, setMotivo] = useState("");
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!motivo.trim()) {
            setError("Ingresá un motivo de cancelación.");
            return;
        }

        await onConfirmar(motivo.trim());
    };

    return (
        <Modal titulo="Cancelar turno" onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <p>¿Seguro que querés cancelar este turno? Esta acción no se puede deshacer.</p>

                <Input
                    label="Motivo de cancelación"
                    placeholder="Ej: Surgió un imprevisto"
                    value={motivo}
                    onChange={(e) => {
                        setMotivo(e.target.value);
                        setError("");
                    }}
                    required
                    disabled={disabled}
                />

                {error && (
                    <p className="mensaje-error" role="alert">
                        {error}
                    </p>
                )}

                <div className="acciones">
                    <Button
                        tipo="cancelar"
                        type="submit"
                        ariaLabel="Confirmar cancelación del turno"
                        disabled={disabled}
                    >
                        Confirmar cancelación
                    </Button>

                    <Button
                        tipo="simple"
                        type="button"
                        ariaLabel="Volver sin cancelar"
                        onClick={onClose}
                        disabled={disabled}
                    >
                        Volver
                    </Button>
                </div>
            </form>
        </Modal>
    );
}

export default FormularioCancelacion;