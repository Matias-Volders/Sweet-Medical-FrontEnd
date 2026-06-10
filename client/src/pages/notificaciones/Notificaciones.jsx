import "./Notificaciones.css";
import NotificationCard from "../../components/cards/NotificationCard";

function Notificaciones() {

    const notificaciones = [
        {
            id: 1,
            mensaje: "Su turno con la Dra. Laura Martínez fue confirmado.",
            tipo: "confirmación",
            remitente: "Sistema",
            fechaCreacion: "2026-06-10T14:30:00",
            leida: false,
        },
        {
            id: 2,
            mensaje: "El turno de Cardiología fue reprogramado.",
            tipo: "reprogramación",
            remitente: "Administración",
            fechaCreacion: "2026-06-08T09:15:00",
            leida: true,
        },
    ];

    return (
        <section className="notificaciones-page" aria-label="Centro de notificaciones">
            <h1>Notificaciones</h1>

            <p className="notificaciones-description">
                Consultá todas las notificaciones relacionadas con tus turnos,
                modificaciones, cancelaciones y recordatorios.
            </p>

            <div className="notificaciones-lista" role="list" aria-label="Listado de notificaciones">
                {notificaciones.map((notificacion) => (
                    <NotificationCard
                        key={notificacion.id}
                        mensaje={notificacion.mensaje}
                        tipo={notificacion.tipo}
                        remitente={notificacion.remitente}
                        fechaCreacion={notificacion.fechaCreacion}
                        leida={notificacion.leida}
                    />
                ))}
            </div>
        </section>
    );
}

export default Notificaciones;