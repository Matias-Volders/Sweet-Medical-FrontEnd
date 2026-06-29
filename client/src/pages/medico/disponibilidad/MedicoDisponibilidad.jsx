import { useState } from "react";
import "../Medico.css";
import "./MedicoDisponibilidad.css";
import Button from "../../../components/button/Button";
import Input from "../../../components/input/Input";
import Select from "../../../components/select/Select";
import Modal from "../../../components/modal/Modal";
import Skeleton from "../../../components/skeleton/Skeleton";
import { useAuth } from "../../../context/AuthContext";
import { useMedicoDisponibilidad } from "../../../hooks/useMedicoDisponibilidad";
import { useToast } from "../../../hooks/useToast";
import ToastContainer from "../../../components/toasts/ToastContainer";

const DIAS = [
    { value: "lunes", label: "Lunes" },
    { value: "martes", label: "Martes" },
    { value: "miercoles", label: "Miércoles" },
    { value: "jueves", label: "Jueves" },
    { value: "viernes", label: "Viernes" },
    { value: "sabado", label: "Sábado" },
    { value: "domingo", label: "Domingo" },
];

const formatearDia = (dia) =>
    DIAS.find((d) => d.value === dia?.toLowerCase())?.label || dia;

function MedicoDisponibilidad() {
    const { usuario } = useAuth();
    const { toasts, agregarToast, quitarToast } = useToast();
    const medicoId = usuario?.perfilId || usuario?.medicoId;

    const [modalAbierto, setModalAbierto] = useState(false);

    const {
        inputDia, setDia,
        inputDesde, setDesde,
        inputHasta, setHasta,
        inputServicio, setServicio,
        servicios,
        cargando,
        cargandoLista,
        handleGuardar,
        disponibilidades,
        disponibilidadEditandoId,
        iniciarEdicion,
        cancelarEdicion,
        handleEliminar,
    } = useMedicoDisponibilidad(medicoId, agregarToast);

    const estaEditando = Boolean(disponibilidadEditandoId);

    const ordenDias = DIAS.map((d) => d.value);

    const disponibilidadesOrdenadas = [...disponibilidades].sort(
        (a, b) => ordenDias.indexOf(a.diaSemana?.toLowerCase()) - ordenDias.indexOf(b.diaSemana?.toLowerCase())
    );

    const abrirModalNueva = () => {
        cancelarEdicion();
        setModalAbierto(true);
    };

    const abrirModalEdicion = (disponibilidad) => {
        iniciarEdicion(disponibilidad);
        setModalAbierto(true);
    };

    const cerrarModal = () => {
        cancelarEdicion();
        setModalAbierto(false);
    };

    const handleSubmit = async (e) => {
        const exito = await handleGuardar(e);

        if (exito) {
            setModalAbierto(false);
        }
    };

    return (
        <section className="medico-page" aria-label="Gestión de disponibilidad médica">
            <div className="disponibilidad-header">
                <h1>Disponibilidad médica</h1>

                <Button
                    tipo="confirmar"
                    type="button"
                    ariaLabel="Agregar nueva disponibilidad"
                    onClick={abrirModalNueva}
                >
                    Agregar disponibilidad
                </Button>
            </div>

            {cargandoLista ? (
                <div className="disponibilidad-grid" aria-busy="true" aria-live="polite">
                    {[1, 2, 3].map((i) => <Skeleton key={i} />)}
                </div>
            ) : disponibilidadesOrdenadas.length === 0 ? (
                <div className="disponibilidad-empty" role="status" aria-live="polite">
                    Todavía no tenés disponibilidad configurada.
                </div>
            ) : (
                <div className="disponibilidad-grid" role="list" aria-label="Disponibilidad actual del médico">
                    {disponibilidadesOrdenadas.map((d) => (
                        <article className="disponibilidad-card" key={d._id} role="listitem">
                            <h3>{formatearDia(d.diaSemana)}</h3>

                            <p><strong>Horario:</strong> {d.horaDesde} a {d.horaHasta}</p>
                            <p><strong>Servicio:</strong> {d.servicioId?.nombre || "No informado"}</p>

                            <div className="acciones">
                                <Button
                                    tipo="simple"
                                    type="button"
                                    ariaLabel={`Editar disponibilidad del ${formatearDia(d.diaSemana)}`}
                                    onClick={() => abrirModalEdicion(d)}
                                    disabled={cargando}
                                >
                                    Editar
                                </Button>

                                <Button
                                    tipo="cancelar"
                                    type="button"
                                    ariaLabel={`Eliminar disponibilidad del ${formatearDia(d.diaSemana)}`}
                                    onClick={() => handleEliminar(d._id)}
                                    disabled={cargando}
                                >
                                    Eliminar
                                </Button>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            {modalAbierto && (
                <Modal
                    titulo={estaEditando ? "Editar disponibilidad" : "Agregar disponibilidad"}
                    onClose={cerrarModal}
                >
                    <form className="medico-form" onSubmit={handleSubmit}>
                        <Select
                            label="Día de atención"
                            value={inputDia}
                            onChange={(e) => setDia(e.target.value)}
                            required
                            options={DIAS}
                        />

                        <Select
                            label="Servicio"
                            value={inputServicio}
                            onChange={(e) => setServicio(e.target.value)}
                            required
                            options={servicios.map((s) => ({ value: s._id, label: s.nombre }))}
                        />

                        <Input
                            label="Hora desde"
                            type="time"
                            value={inputDesde}
                            onChange={(e) => setDesde(e.target.value)}
                            required
                        />

                        <Input
                            label="Hora hasta"
                            type="time"
                            value={inputHasta}
                            onChange={(e) => setHasta(e.target.value)}
                            required
                        />

                        <div className="acciones">
                            <Button
                                tipo="confirmar"
                                type="submit"
                                ariaLabel={estaEditando ? "Guardar cambios de disponibilidad" : "Guardar disponibilidad"}
                                disabled={cargando}
                            >
                                {estaEditando ? "Guardar cambios" : "Guardar disponibilidad"}
                            </Button>

                            <Button
                                tipo="simple"
                                type="button"
                                ariaLabel="Cancelar"
                                onClick={cerrarModal}
                                disabled={cargando}
                            >
                                Cancelar
                            </Button>
                        </div>
                    </form>
                </Modal>
            )}

            <ToastContainer toasts={toasts} onClose={quitarToast} />
        </section>
    );
}

export default MedicoDisponibilidad;