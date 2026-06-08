import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import "./Perfil.css";

function PerfilMedico({ usuario }) {
    const [medico, setMedico] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const cargarMedico = async () => {
            if (!usuario?.perfilId) {
                setCargando(false);
                return;
            }

            try {
                setError("");
                setCargando(true);

                const response = await apiClient.get(`/medicos/${usuario.perfilId}`);
                setMedico(response.data);
            } catch (error) {
                console.error("Error al cargar perfil médico:", error);
                setError("No se pudieron cargar los datos completos del médico.");
            } finally {
                setCargando(false);
            }
        };

        cargarMedico();
    }, [usuario]);

    if (cargando) {
        return (
            <section className="perfil-page">
                <p>Cargando datos del médico...</p>
            </section>
        );
    }

    return (
        <section className="perfil-page">
            <div className="perfil-header">
                <span className="perfil-badge medico">Médico</span>
                <h1>Mi perfil profesional</h1>
                <p>Consultá la información asociada a tu cuenta médica.</p>
            </div>

            {error && <div className="perfil-alert">{error}</div>}

            <div className="perfil-card">
                <div className="perfil-avatar medico">
                    {medico?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "M"}
                </div>

                <div className="perfil-info">
                    <h2>Datos del médico</h2>

                    <div className="perfil-grid">
                        <div className="perfil-field">
                            <span>Nombre</span>
                            <strong>{medico?.nombre || "No informado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Matrícula</span>
                            <strong>{medico?.matricula || "No informada"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Email</span>
                            <strong>{medico?.email || usuario.email || "No informado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Rol</span>
                            <strong>{usuario.rol}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>ID de médico</span>
                            <strong>{usuario.perfilId || "No asociado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>ID de usuario</span>
                            <strong>{usuario.id || usuario._id || "No disponible"}</strong>
                        </div>
                    </div>
                </div>
            </div>

            {!usuario.perfilId && (
                <div className="perfil-alert">
                    Este usuario todavía no tiene un perfil médico asociado.
                </div>
            )}
        </section>
    );
}

export default PerfilMedico;