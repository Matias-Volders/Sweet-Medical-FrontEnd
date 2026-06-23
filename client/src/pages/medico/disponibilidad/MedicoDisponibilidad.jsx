import "../Medico.css";
import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Select from "../../../components/select/Select";
import { useAuth } from "../../../context/AuthContext";
import {useMedicoDisponibilidad} from "../../../hooks/useMedicoDisponibilidad";
import {useToast} from "../../../hooks/useToast";
import ToastContainer from "../../../components/toasts/ToastContainer";

function MedicoDisponibilidad() {
    const { usuario } = useAuth();
    const { toasts, agregarToast, quitarToast } = useToast();
    const {
        inputDia, setDia,
        inputDesde, setDesde,
        inputHasta, setHasta,
        inputSede, setSede,
        inputServicio, setServicio,
        servicios,
        cargando,
        error,
        handleGuardar,
        disponibilidades,
    } = useMedicoDisponibilidad(usuario.medicoId, agregarToast);

    return (
        <section className="medico-page" aria-label="Gestión de disponibilidad médica">
            <h1>Disponibilidad médica</h1>

            <form className="medico-form" onSubmit={handleGuardar}>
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

                <Select
                    label="Servicio"
                    value={inputServicio}
                    onChange={e => setServicio(e.target.value)}
                    required
                    options={servicios.map(s => ({value: s._id, label: s.nombre}))}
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

                <Button tipo="confirmar" ariaLabel="Guardar disponibilidad" disabled={cargando}>Guardar disponibilidad</Button>
            </form>

            {disponibilidades.length > 0 && (
                <div className="disponibilidad-lista}" role="list" aria-label="Disponbilidad actual del médico">
                    <h2>Disponibilidad actual</h2>
                    {disponibilidades.map((d) => (
                        <article className="disponibilidad-card" key={d._id} role="listitem">
                            <p><strong>Día:</strong> {d.diaSemana}</p>
                            <p><strong>Horario:</strong> {d.horaDesde} a {d.horaHasta}</p>
                            <p><strong>Servicio:</strong> {d.servicioId?.nombre || "No informado"}</p>
                        </article>
                    ))}
                </div>
            )}

            <ToastContainer toasts={toasts} onClose={quitarToast} />
        </section>
    );
}

export default MedicoDisponibilidad;