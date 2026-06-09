import { useEffect, useState } from "react";
import { useAuth } from "../../../context/AuthContext";
import apiClient from "../../../api/apiClient";
import DashboardGrid from "../../../components/dashboard/DashboardGrid";
import "../Paciente.css";

const ITEMS_PACIENTE = [
    { to: "/buscar-turnos",      titulo: "Buscar turnos",     descripcion: "Buscá turnos disponibles filtrando por especialidad, práctica, médico y sede." },
    { to: "/carrito",            titulo: "Carrito de turnos", descripcion: "Revisá los turnos que preseleccionaste antes de confirmar tu reserva." },
    { to: "/paciente/turnos",    titulo: "Mis turnos",        descripcion: "Consultá tus turnos reservados y cancelalos si es necesario." },
    { to: "/paciente/historial", titulo: "Historial",         descripcion: "Revisá todos tus turnos anteriores y su estado final." },
    { to: "/servicios",          titulo: "Servicios",         descripcion: "Explorá las especialidades y prácticas disponibles en la plataforma." },
    { to: "/notificaciones",     titulo: "Notificaciones",    descripcion: "Leé avisos sobre confirmaciones, cancelaciones y recordatorios de turnos." },
    { to: "/perfil",             titulo: "Perfil",            descripcion: "Consultá tus datos personales, obra social y plan de cobertura." },
];

function PacienteHome() {
    const { usuario } = useAuth();
    const [nombre, setNombre] = useState("");

    useEffect(() => {
        if (!usuario?.perfilId) return;
        apiClient.get(`/pacientes/${usuario.perfilId}`)
            .then(res => setNombre(res.data.nombre))
            .catch(() => {});
    }, [usuario]);

    return (
        <section className="paciente-page" aria-label="Panel principal del paciente">
            <h1>¡Hola, {nombre || usuario?.email}!</h1>
            <DashboardGrid items={ITEMS_PACIENTE} />
        </section>
    );
}

export default PacienteHome;