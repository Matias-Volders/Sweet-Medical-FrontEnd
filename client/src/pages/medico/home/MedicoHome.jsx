import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import apiClient from "../../../api/apiClient";
import DashboardGrid from "../../../components/dashboard/DashboardGrid";
import "../Medico.css";

const ITEMS_MEDICO = [
    { to: "/medico/turnos",         titulo: "Mis turnos",            descripcion: "Revisá tus próximos turnos, marcalos como realizados o cancelalos." },
    { to: "/medico/disponibilidad", titulo: "Disponibilidad",        descripcion: "Definí los días, horarios y sedes en los que atendés." },
    { to: "/servicios",             titulo: "Mis Servicios",             descripcion: "Administrá las especialidades y prácticas que ofrecés." },
    { to: "/medico/historial",      titulo: "Historial de paciente", descripcion: "Buscá un paciente y revisá el historial completo de sus turnos." },
    { to: "/notificaciones",        titulo: "Notificaciones",        descripcion: "Revisá avisos sobre nuevas reservas, cancelaciones y cambios de fecha." },
    { to: "/perfil",                titulo: "Perfil",                descripcion: "Consultá tus datos profesionales." },
];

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
        <section className="medico-page" aria-label="Panel principal del médico">
            <h1>¡Hola, {nombre || usuario?.email}!</h1>
            <DashboardGrid items={ITEMS_MEDICO} />
        </section>
    );
}

export default MedicoHome;