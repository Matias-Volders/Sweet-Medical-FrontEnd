import { useState } from "react";
import Modal from "../modal/Modal";
import Button from "../button/Button";
import Input from "../input/Input";

function FormularioCambioFecha({
                                   titulo = "Solicitar cambio de fecha",
                                   onSubmit,
                                   onClose,
                                   disabled,
                                   textoBoton = "Enviar",
                               }) {
    const [nuevaFechaHora, setNuevaFechaHora] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!nuevaFechaHora) {
            alert("Seleccioná una nueva fecha y hora.");
            return;
        }

        await onSubmit(new Date(nuevaFechaHora).toISOString());
        setNuevaFechaHora("");
    };

    return (
        <Modal titulo={titulo} onClose={onClose}>
            <form onSubmit={handleSubmit}>
                <Input
                    label="Nueva fecha y hora"
                    type="datetime-local"
                    value={nuevaFechaHora}
                    onChange={(event) => setNuevaFechaHora(event.target.value)}
                    disabled={disabled}
                />

                <div className="acciones">
                    <Button
                        tipo="confirmar"
                        type="submit"
                        ariaLabel={textoBoton}
                        disabled={disabled}
                    >
                        {textoBoton}
                    </Button>

                    <Button
                        tipo="simple"
                        type="button"
                        ariaLabel="Cerrar formulario de cambio"
                        onClick={onClose}
                        disabled={disabled}
                    >
                        Cerrar
                    </Button>
                </div>
            </form>
        </Modal>
    );
}

export default FormularioCambioFecha;