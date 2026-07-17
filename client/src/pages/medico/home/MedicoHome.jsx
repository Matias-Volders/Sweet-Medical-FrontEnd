import { useAuth } from "../../../context/AuthContext";
import DashboardGrid from "../../../components/dashboard/DashboardGrid";
import { useMedicoNombre } from "../../../hooks/useMedicoNombre";
import RecordatorioBanner from "../../../components/recordatorio/RecordatorioBanner";
import "../Medico.css";

const ITEMS_MEDICO = [
    { to: "/medico/turnos",         titulo: "Mis turnos",            descripcion: "Revisá tus próximos turnos, marcalos como realizados o cancelalos." },
    { to: "/medico/disponibilidad", titulo: "Disponibilidad",        descripcion: "Definí los días, horarios y sedes en los que atendés." },
    { to: "/servicios",             titulo: "Mis Servicios",         descripcion: "Administrá las especialidades y prácticas que ofrecés." },
    { to: "/medico/historial",      titulo: "Historial de paciente", descripcion: "Buscá un paciente y revisá el historial completo de sus turnos." },
    { to: "/notificaciones",        titulo: "Notificaciones",        descripcion: "Revisá avisos sobre nuevas reservas, cancelaciones y cambios de fecha." },
];

function MedicoHome() {
    const { usuario } = useAuth();
    const medicoId = usuario?.perfilId || usuario?.medicoId;
    const { nombre } = useMedicoNombre(medicoId);

    return (
        <section className="page-container" aria-label="Panel principal del médico">
            <RecordatorioBanner />
            <h1>¡Hola, {nombre || usuario?.email}!</h1>
            <DashboardGrid items={ITEMS_MEDICO} />
        </section>
    );
}

export default MedicoHome;