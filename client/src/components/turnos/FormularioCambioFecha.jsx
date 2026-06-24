import { useState } from "react";
import Button from "../button/Button";
import Input from "../input/Input";

function FormularioCambioFecha({
                                   onSubmit,
                                   onClose,
                                   disabled,
                                   textoBoton = "Enviar",
                                   className = "paciente-form",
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
        <form className={className} onSubmit={handleSubmit}>
            <Input
                label="Nueva fecha y hora"
                type="datetime-local"
                value={nuevaFechaHora}
                onChange={(event) => setNuevaFechaHora(event.target.value)}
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
    );
}

export default FormularioCambioFecha;