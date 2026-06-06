import "../Medico.css";
import Button from "../../../components/button/Button";

function MedicoDisponibilidad() {
    return (
        <section className="medico-page">
            <h1>Disponibilidad médica</h1>

            <p className="medico-description">
                Acá el médico puede consultar los días y horarios en los que atiende.
            </p>

            <form className="medico-form">
                <label>Día de atención</label>
                <select>
                    <option>Lunes</option>
                    <option>Martes</option>
                    <option>Miércoles</option>
                    <option>Jueves</option>
                    <option>Viernes</option>
                </select>

                <label>Hora desde</label>
                <input type="time" />

                <label>Hora hasta</label>
                <input type="time" />

                <label>Sede</label>
                <input type="text" placeholder="Ej: Palermo" />

                <Button tipo="confirmar">Guardar disponibilidad</Button>
            </form>

            <div className="disponibilidad-lista">
                <h2>Disponibilidad actual</h2>

                <div className="disponibilidad-card">
                    <p><strong>Día:</strong> Lunes</p>
                    <p><strong>Horario:</strong> 09:00 a 13:00</p>
                    <p><strong>Sede:</strong> Palermo</p>
                </div>

                <div className="disponibilidad-card">
                    <p><strong>Día:</strong> Miércoles</p>
                    <p><strong>Horario:</strong> 14:00 a 18:00</p>
                    <p><strong>Sede:</strong> Recoleta</p>
                </div>
            </div>
        </section>
    );
}

export default MedicoDisponibilidad;