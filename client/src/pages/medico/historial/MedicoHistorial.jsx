import "../Medico.css";
import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import { useState } from "react";

function MedicoHistorial() {
    const [inputBusqueda, setBusqueda] = useState("");

    return (
        <section className="medico-page">
            <h1>Historial de paciente</h1>

            <p className="medico-description">
                Desde esta pantalla el médico puede buscar un paciente y consultar sus turnos anteriores.
            </p>

            <form className="medico-form">
                <Input
                    label="Buscar paciente"
                    placeholder="Nombre, apellido o DNI"
                    value={inputBusqueda}
                    onChange={e => setBusqueda(e.target.value)}
                />

                <Button tipo="confirmar" >Buscar historial</Button>
            </form>

            <div className="historial-lista">
                <h2>Resultados</h2>

                <div className="historial-card">
                    <p><strong>Paciente:</strong> María González</p>
                    <p><strong>Servicio:</strong> Consulta clínica</p>
                    <p><strong>Fecha:</strong> 02/05/2026</p>
                    <p><strong>Estado:</strong> Realizado</p>
                    <p><strong>Observación:</strong> Control general.</p>
                </div>

                <div className="historial-card">
                    <p><strong>Paciente:</strong> María González</p>
                    <p><strong>Servicio:</strong> Cardiología</p>
                    <p><strong>Fecha:</strong> 18/04/2026</p>
                    <p><strong>Estado:</strong> Cancelado</p>
                    <p><strong>Observación:</strong> Cancelado por el paciente.</p>
                </div>
            </div>
        </section>
    );
}

export default MedicoHistorial;