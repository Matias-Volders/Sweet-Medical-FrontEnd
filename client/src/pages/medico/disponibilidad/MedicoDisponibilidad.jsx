import "../Medico.css";
import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Select from "../../../components/select/Select";
import { useState } from "react";

function MedicoDisponibilidad() {
    const [inputDia, setDia] = useState("");
    const [inputDesde, setDesde] = useState("");
    const [inputHasta, setHasta] = useState("");
    const [inputSede, setSede] = useState("");

    return (
        <section className="medico-page" aria-label="Gestión de disponibilidad médica">
            <h1>Disponibilidad médica</h1>
            
            <form className="medico-form">
                <Select
                    label="Día de atención"
                    value={inputDia}
                    onChange={e => setDia(e.target.value)}
                    required
                    options={[
                        { value: "LUNES", label: "Lunes" },
                        { value: "MARTES", label: "Martes" },
                        { value: "MIERCOLES", label: "Miércoles" },
                        { value: "JUEVES", label: "Jueves" },
                        { value: "VIERNES", label: "Viernes" },
                    ]}
                />

                <Input
                    label="Hora desde" 
                    type="time" 
                    value={inputDesde}
                    onChange={e => setDesde(e.target.value)}
                    required
                />
                <Input 
                    label="Hora hasta" 
                    type="time" 
                    value={inputHasta} 
                    onChange={e => setHasta(e.target.value)}
                    required
                />
                <Input 
                    label="Sede" 
                    placeholder="Ej: Palermo" 
                    value={inputSede} 
                    onChange={e => setSede(e.target.value)}
                    required
                />

                <Button tipo="confirmar" ariaLabel="Guardar disponibilidad">Guardar disponibilidad</Button>
            </form>

            <div className="disponibilidad-lista" role="list" aria-label="Disponibilidad actual">
                <h2>Disponibilidad actual</h2>

                <div className="disponibilidad-card" role="listitem">
                    <p><strong>Día:</strong> Lunes</p>
                    <p><strong>Horario:</strong> 09:00 a 13:00</p>
                    <p><strong>Sede:</strong> Palermo</p>
                </div>

                <div className="disponibilidad-card" role="listitem">
                    <p><strong>Día:</strong> Miércoles</p>
                    <p><strong>Horario:</strong> 14:00 a 18:00</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                </div>
            </div>
        </section>
    );
}

export default MedicoDisponibilidad;