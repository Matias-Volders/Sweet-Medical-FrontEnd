import { useState } from "react";
import usePacientePerfil from "../../hooks/usePacientePerfil";
import "./Perfil.css";
import PerfilField from "../../components/perfil/PerfilField";
import Button from "../../components/button/Button";
import ToastContainer from "../../components/toasts/ToastContainer";
import {useToast} from "../../hooks/useToast";
import Spinner from "../../components/spinner/Spinner";

function PerfilPaciente({ usuario }) {
    const {paciente, cargando, error, guardando, handleGuardar} = usePacientePerfil(usuario);
    const [editando, setEditando] = useState(false);
    const [form, setForm] = useState({nombre: "", email: "", dni: ""})
    const [errorLocal, setErrorLocal] = useState("");
    const { toasts, agregarToast, quitarToast } = useToast();

    const obtenerNombreObraSocial = () => {
        if (paciente?.obraSocial?.nombre) return paciente.obraSocial.nombre;
        if (paciente?.obraSocialId?.nombre) return paciente.obraSocialId.nombre;
        if (paciente?.obraSocialNombre) return paciente.obraSocialNombre;
        return "No informada";
    };

    const obtenerNombrePlan = () => {
        if (paciente?.plan?.nombre) return paciente.plan.nombre;
        if (paciente?.planId?.nombre) return paciente.planId.nombre;
        if (paciente?.planNombre) return paciente.planNombre;
        return "No informado";
    };

    const handleEditar = () => {
        setForm({
            nombre: paciente?.nombre || "",
            email: paciente?.email || usuario.email || "",
            dni: paciente?.dni || "",
        })
        setEditando(true);
    };

    const handleCancelar = () => {
        setEditando(false);
    };

    const handleChange = (e) => {
        setForm(prev => ({...prev, [e.target.name]: e.target.value}));
    };

    const validarForm = () => {
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(form.nombre)) {
            return "El nombre solo puede contener letras.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(form.email)) {
            return "El email no es válido.";
        }
        if (!/^\d{8}$/.test(form.dni)) {
            return "El DNI debe tener 8 números.";
        }
        return null;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const errorValidacion = validarForm();
        if (errorValidacion){
            setErrorLocal(errorValidacion);
            return;
        }
        setErrorLocal("");
        const ok = await handleGuardar(form);
        if (ok) {
            setEditando(false);
            agregarToast("Usuario modificado con éxito", "exito");
        }
    };

    if (cargando) {
        return (
            <section className="perfil-page" aria-busy="true" aria-live="polite">
                <Spinner />
            </section>
        );
    }

    return (
        <section className="perfil-page" aria-label="Perfil del paciente">
            <div className="perfil-header">
                <h1>Mi perfil</h1>
                <p>Consultá la información principal de tu cuenta de paciente.</p>
            </div>

            {(error || errorLocal) && (
                <div className="perfil-alert" role="alert" aria-live="assertive">
                    { error || errorLocal}
                </div>
            )}

            <div className="perfil-card">
                <div className="perfil-avatar" aria-hidden="true">
                    {paciente?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "P"}
                </div>

                <div className="perfil-info">
                    <h2>{editando ? "Editar perfil" : "Datos del paciente"}</h2>
                    {editando ? (
                        <form onSubmit={handleSubmit} aria-label="Editar perfil paciente">
                            <div className="perfil-grid">
                                <PerfilField label="Nombre" name="nombre" valor={form.nombre} onChange={handleChange} required />
                                <PerfilField label="Usuario" valor={paciente?.usuario} />
                                <PerfilField label="Email" name="email" type="email" valor={form.email} onChange={handleChange} required />
                                <PerfilField label="DNI" name="dni" valor={form.dni} onChange={handleChange} required />
                                <PerfilField label="Obra social" valor={obtenerNombreObraSocial()} />
                                <PerfilField label="Plan" valor={obtenerNombrePlan()} />
                            </div>
                            <div className="perfil-form-action" style={{ visibility: editando ? "visible" : "hidden" }}>
                                <Button
                                    tipo="simple"
                                    disabled={guardando}
                                >
                                    {guardando ? "Guardando..." : "Guardar cambios"}
                                </Button>
                                <Button
                                    tipo="cancelar"
                                    onClick={handleCancelar}
                                >
                                    Cancelar
                                </Button>
                            </div>
                        </form>
                    ) : (
                        <>
                            <div className="perfil-grid">
                                <PerfilField label="Nombre" valor={paciente?.nombre} />
                                <PerfilField label="Usuario" valor={paciente?.usuario} />
                                <PerfilField label="Email" valor={paciente?.email || usuario.email} />
                                <PerfilField label="DNI" valor={paciente?.dni} />
                                <PerfilField label="Obra social" valor={obtenerNombreObraSocial()} />
                                <PerfilField label="Plan" valor={obtenerNombrePlan()} />
                            </div>
                            <div className="perfil-form-action" style={{ visibility: "hidden" }}>

                            </div>
                            </>
                    )}
                </div>
                <Button
                    className="app-button-simple"
                    onClick={handleEditar}
                    aria-label="Editar datos del perfil"
                    style={{ visibility: editando ? "hidden" : "visible" }}
                >
                    Editar
                </Button>
            </div>

            {!usuario.perfilId && (
                <div className="perfil-alert" role="alert">
                    Este usuario todavía no tiene un perfil de paciente asociado.
                </div>
            )}

            <ToastContainer toasts={toasts} onClose={quitarToast} />
        </section>
    );
}

export default PerfilPaciente;