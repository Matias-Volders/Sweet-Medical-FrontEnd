import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import PerfilField from "../../components/perfil/PerfilField";
import ServicioBadge from "../../components/badge/ServicioBadge";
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
            <section className="perfil-page" aria-busy="true" aria-live="polite">
                <p>Cargando datos del médico...</p>
            </section>
        );
    }

    return (
        <section className="perfil-page" aria-label="Perfil del médico">
            <div className="perfil-header">
                <h1>Mi perfil profesional</h1>
                <p>Consultá la información principal de tu cuenta médica.</p>
            </div>

            {error && <div className="perfil-alert" role="alert" aria-live="assertive">{error}</div>}

            <div className="perfil-card">
                <div
                    className="perfil-avatar medico"
                    aria-label={`Inicial del nombre: ${medico?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "M"}`}
                    aria-hidden="true"
                >
                    {medico?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "M"}
                </div>

                <div className="perfil-info">
                    <h2>Datos del médico</h2>

                    <div className="perfil-grid">
                        <PerfilField label="Nombre" valor={medico?.nombre} />
                        <PerfilField label="Email" valor={medico?.email || usuario.email} />
                        <PerfilField label="Matrícula" valor={medico?.matricula} />
                        <PerfilField label="Sede/s" valor={medico?.sedes?.join(", ")} />
                    </div>

                    {medico?.servicios?.length > 0 && (
                        <div className="perfil-servicios">
                            <h3>Servicios</h3>
                            <div className="perfil-badges">
                                {medico.servicios.map(s => (
                                    <ServicioBadge key={s._id} tipo={s.tipo} nombre={s.nombre} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {!usuario.perfilId && (
                <div className="perfil-alert" role="alert">
                    Este usuario todavía no tiene un perfil médico asociado.
                </div>
            )}
        </section>
    );
}

export default PerfilMedico;