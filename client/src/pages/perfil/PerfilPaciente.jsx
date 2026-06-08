import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import "./Perfil.css";

function PerfilPaciente({ usuario }) {
    const [paciente, setPaciente] = useState(null);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const cargarPaciente = async () => {
            if (!usuario?.perfilId) {
                setCargando(false);
                return;
            }

            try {
                setError("");
                setCargando(true);

                const response = await apiClient.get(`/pacientes/${usuario.perfilId}`);
                setPaciente(response.data);
            } catch (error) {
                console.error("Error al cargar perfil paciente:", error);
                setError("No se pudieron cargar los datos completos del paciente.");
            } finally {
                setCargando(false);
            }
        };

        cargarPaciente();
    }, [usuario]);

    if (cargando) {
        return (
            <section className="perfil-page">
                <p>Cargando datos del paciente...</p>
            </section>
        );
    }

    return (
        <section className="perfil-page">
            <div className="perfil-header">
                <span className="perfil-badge">Paciente</span>
                <h1>Mi perfil</h1>
                <p>Consultá la información asociada a tu cuenta de paciente.</p>
            </div>

            {error && <div className="perfil-alert">{error}</div>}

            <div className="perfil-card">
                <div className="perfil-avatar">
                    {paciente?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "P"}
                </div>

                <div className="perfil-info">
                    <h2>Datos del paciente</h2>

                    <div className="perfil-grid">
                        <div className="perfil-field">
                            <span>Nombre</span>
                            <strong>{paciente?.nombre || "No informado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>DNI</span>
                            <strong>{paciente?.dni || "No informado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Usuario</span>
                            <strong>{paciente?.usuario || "No informado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Email</span>
                            <strong>{paciente?.email || usuario.email || "No informado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Rol</span>
                            <strong>{usuario.rol}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>ID de paciente</span>
                            <strong>{usuario.perfilId || "No asociado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Obra social</span>
                            <strong>
                                {paciente?.obraSocialId?.nombre ||
                                    paciente?.obraSocial?.nombre ||
                                    paciente?.obraSocialId ||
                                    "No informada"}
                            </strong>
                        </div>

                        <div className="perfil-field">
                            <span>Plan</span>
                            <strong>
                                {paciente?.planId?.nombre ||
                                    paciente?.plan?.nombre ||
                                    paciente?.planId ||
                                    "No informado"}
                            </strong>
                        </div>
                    </div>
                </div>
            </div>

            {!usuario.perfilId && (
                <div className="perfil-alert">
                    Este usuario todavía no tiene un perfil de paciente asociado.
                </div>
            )}
        </section>
    );
}

export default PerfilPaciente;