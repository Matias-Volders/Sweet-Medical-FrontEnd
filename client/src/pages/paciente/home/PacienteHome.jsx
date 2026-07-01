import { useAuth } from "../../../context/AuthContext";
import DashboardGrid from "../../../components/dashboard/DashboardGrid";
import { usePacienteNombre } from "../../../hooks/usePacienteNombre";
import RecordatorioBanner from "../../../components/recordatorio/RecordatorioBanner";
import "../Paciente.css";

const ITEMS_PACIENTE = [
    { to: "/buscar-turnos",      titulo: "Buscar turnos",     descripcion: "Buscá turnos disponibles filtrando por especialidad, práctica, médico y sede." },
    { to: "/carrito",            titulo: "Carrito de turnos", descripcion: "Revisá los turnos que preseleccionaste antes de confirmar tu reserva." },
    { to: "/paciente/turnos",    titulo: "Mis turnos",        descripcion: "Consultá tus turnos reservados y cancelalos si es necesario." },
    { to: "/paciente/historial", titulo: "Historial",         descripcion: "Revisá todos tus turnos anteriores y su estado final." },
    { to: "/servicios",          titulo: "Servicios",         descripcion: "Explorá las especialidades y prácticas disponibles en la plataforma." },
    { to: "/notificaciones",     titulo: "Notificaciones",    descripcion: "Leé avisos sobre confirmaciones, cancelaciones y recordatorios de turnos." },
];

function PacienteHome() {
    const { usuario } = useAuth();
    const pacienteId = usuario?.perfilId || usuario?.pacienteId;
    const { nombre } = usePacienteNombre(pacienteId);

    return (
        <section className="page-container" aria-label="Panel principal del paciente">
            <RecordatorioBanner />
            <h1>¡Hola, {nombre || usuario?.email}!</h1>
            <DashboardGrid items={ITEMS_PACIENTE} />
        </section>
    );
}

export default PacienteHome;