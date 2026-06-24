import {useState} from "react";
import useMedicoPerfil from "../../hooks/useMedicoPerfil";
import Button from "../../components/button/Button";
import ToastContainer from "../../components/toasts/ToastContainer";
import {useToast} from "../../hooks/useToast";
import PerfilField from "../../components/perfil/PerfilField";
import ServicioBadge from "../../components/badge/ServicioBadge";
import "./Perfil.css";
import Spinner from "../../components/spinner/Spinner";

function PerfilMedico({ usuario }) {
    const { medico, serviciosDisponibles, cargando, error, guardando, handleGuardar } = useMedicoPerfil(usuario);
    const [editando, setEditando] = useState(false);
    const [form, setForm] = useState({ nombre: "", email: "", sede: "", servicios: [] });
    const [errorLocal, setErrorLocal] = useState("");
    const { toasts, agregarToast, quitarToast } = useToast();

    const handleEditar = () => {
        setForm({
            nombre: medico?.nombre || "",
            email: medico?.email || usuario.email || "",
            sede: medico?.sedes?.[0] || "",
            servicios: medico?.servicios?.map(s => s._id) || [],
        });
        setEditando(true);
    }

    const handleCancelar = () => {
        setErrorLocal("");
        setEditando(false);
    };

    const handleChange = (e) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    };

    const toggleServicio = (id) => {
        setForm(prev => ({
            ...prev,
            servicios: prev.servicios.includes(id)
                ? prev.servicios.filter(s => s !== id)
                : [...prev.servicios, id],
        }));
    };

    const validarForm = () => {
        if (!/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(form.nombre)) {
            return "El nombre solo puede contener letras.";
        }
        if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(form.email)) {
            return "El email no es válido.";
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
            agregarToast("Perfil modificado con éxito", "exito");
            setEditando(false);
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
        <section className="perfil-page" aria-label="Perfil del médico">
            <div className="perfil-header">
                <h1>Mi perfil profesional</h1>
                <p>Consultá la información principal de tu cuenta médica.</p>
            </div>

            { (error || errorLocal) && (
                <div className="perfil-alert" role="alert" aria-live="assertive">
                    {errorLocal || error}
                </div>
            )}

            <div className="perfil-card">
                <div
                    className="perfil-avatar medico"
                    aria-label={`Inicial del nombre: ${medico?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "M"}`}
                    aria-hidden="true"
                >
                    {medico?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "M"}
                </div>

                <div className="perfil-info">
                    <h2>{editando ? "Editar perfil" : "Datos del médico"}</h2>
                    <form onSubmit={handleSubmit} aria-label="Editar perfil médico">
                        <div className="perfil-grid">
                            <PerfilField label="Nombre" name="nombre" valor={editando ? form.nombre : medico?.nombre} onChange={editando ? handleChange : undefined} />
                            <PerfilField label="Email" name="email" type="email" valor={editando ? form.email : medico?.email || usuario.email} onChange={editando ? handleChange : undefined} />
                            <PerfilField label="Matrícula" valor={medico?.matricula} />
                            <PerfilField label="Sede" name="sede" valor={editando ? form.sede : medico?.sedes?.join(", ")} onChange={editando ? handleChange : undefined} />
                        </div>
                        <div className="perfil-servicios">
                            <h3>Servicios</h3>
                            {editando ? (
                                <div className="perfil-badges">
                                    {serviciosDisponibles.map(s => (
                                        <label key={s.id} className="perfil-checkbox">
                                            <input
                                                type="checkbox"
                                                checked={form.servicios.includes(s._id)}
                                                onChange={() => toggleServicio(s._id)}
                                            />
                                            {s.nombre}
                                        </label>
                                    ))}
                                </div>
                            ) : (
                                <div className="perfil-badges">
                                    {medico?.servicios?.length > 0
                                        ? medico.servicios.map(s => (
                                            <ServicioBadge key={s._id} tipo={s.tipo} nombre={s.nombre} />
                                        ))
                                        : <p>No hay servicios asociados</p>
                                    }
                                </div>
                            )}
                        </div>
                        <div className="perfil-form-action" style={{ visibility: editando ? "visible" : "hidden" }}>
                            <Button tipo="simple" disabled={guardando}>
                                {guardando ? "Guardando..." : "Guardar cambios"}
                            </Button>
                            <Button tipo="cancelar" onClick={handleCancelar}>
                                Cancelar
                            </Button>
                        </div>
                    </form>
                </div>
                    <Button
                        onClick={handleEditar}
                        aria-label="Editar datos del perfil"
                        style={{ visibility: editando ? "hidden" : "visible" }}
                    >
                        Editar
                    </Button>
                </div>

                {!usuario.perfilId && (
                    <div className="perfil-alert" role="alert">
                        Este usuario todavía no tiene un perfil médico asociado.
                    </div>
                )}

            <ToastContainer toasts={toasts} onClose={quitarToast} />
        </section>
    );
}

export default PerfilMedico;