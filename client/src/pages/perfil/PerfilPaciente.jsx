import { useEffect, useState } from "react";
import apiClient from "../../api/apiClient";
import "./Perfil.css";
import PerfilField from "../../components/perfil/PerfilField";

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

    if (cargando) {
        return (
            <section className="perfil-page" aria-busy="true" aria-live="polite">
                <p>Cargando datos del paciente...</p>
            </section>
        );
    }

    return (
        <section className="perfil-page" aria-label="Perfil del paciente">
            <div className="perfil-header">
                <h1>Mi perfil</h1>
                <p>Consultá la información principal de tu cuenta de paciente.</p>
            </div>

            {error && <div className="perfil-alert" role="alert" aria-live="assertive">{error}</div>}

            <div className="perfil-card">
                <div className="perfil-avatar" aria-hidden="true">
                    {paciente?.nombre?.charAt(0).toUpperCase() || usuario.email?.charAt(0).toUpperCase() || "P"}
                </div>

                <div className="perfil-info">
                    <h2>Datos del paciente</h2>

                    <div className="perfil-grid">
                        <PerfilField label="Nombre" valor={paciente?.nombre} />
                        <PerfilField label="Usuario" valor={paciente?.usuario} />
                        <PerfilField label="Email" valor={paciente?.email || usuario.email} />
                        <PerfilField label="DNI" valor={paciente?.dni} />
                        <PerfilField label="Obra social" valor={obtenerNombreObraSocial()} />
                        <PerfilField label="Plan" valor={obtenerNombrePlan()} />
                    </div>
                </div>
            </div>

            {!usuario.perfilId && (
                <div className="perfil-alert" role="alert">
                    Este usuario todavía no tiene un perfil de paciente asociado.
                </div>
            )}
        </section>
    );
}

export default PerfilPaciente;