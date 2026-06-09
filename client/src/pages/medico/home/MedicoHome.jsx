import { Link } from "react-router-dom";
import { useAuth } from "../../../context/AuthContext";
import { useEffect, useState } from "react";
import apiClient from "../../../api/apiClient";
import "../Medico.css";

function MedicoHome() {
    const { usuario } = useAuth();
    const [nombre, setNombre] = useState("");

    useEffect(() => {
        if (!usuario?.perfilId) return;
        apiClient.get(`/medicos/${usuario.perfilId}`)
            .then(res => setNombre(res.data.nombre))
            .catch(() => {});
    }, [usuario]);

    return (
        <section className="medico-page">
            <h1>¡Hola, Dr/a. {nombre || usuario?.email}!</h1>

            <div className="medico-grid">
                <Link to="/medico/turnos" className="medico-card">
                    <h2>Mis turnos</h2>
                    <p>Revisá tus próximos turnos, marcalos como realizados o cancelalos.</p>
                </Link>

                <Link to="/medico/disponibilidad" className="medico-card">
                    <h2>Disponibilidad</h2>
                    <p>Definí los días, horarios y sedes en los que atendés.</p>
                </Link>

                <Link to="/servicios" className="medico-card">
                    <h2>Servicios</h2>
                    <p>Administrá las especialidades y prácticas que ofrecés.</p>
                </Link>

                <Link to="/medico/historial" className="medico-card">
                    <h2>Historial de paciente</h2>
                    <p>Buscá un paciente y revisá el historial completo de sus turnos.</p>
                </Link>

                <Link to="/notificaciones" className="medico-card">
                    <h2>Notificaciones</h2>
                    <p>Revisá avisos sobre nuevas reservas, cancelaciones y cambios de fecha.</p>
                </Link>

                <Link to="/perfil" className="medico-card">
                    <h2>Perfil</h2>
                    <p>Consultá tus datos profesionales</p>
                </Link>
            </div>
        </section>
    );
}

export default MedicoHome;
