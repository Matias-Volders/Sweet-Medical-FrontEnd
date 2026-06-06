import { Link } from "react-router-dom";
import { useCarrito } from "../../../context/CarritoContext";
import "./PacienteBuscar.css";
import Button from "../../../components/button/Button";

function PacienteBuscar() {
    const { agregarTurno, estaEnCarrito } = useCarrito();

    const turnosDisponibles = [
        {
            id: 1,
            servicio: "Consulta clínica",
            medico: "Dra. Laura Martínez",
            fecha: "12/06/2026",
            horario: "10:30 hs",
            sede: "Palermo",
            costo: 3500,
        },
        {
            id: 2,
            servicio: "Cardiología",
            medico: "Dr. Juan Pérez",
            fecha: "13/06/2026",
            horario: "15:00 hs",
            sede: "Recoleta",
            costo: 5000,
        },
        {
            id: 3,
            servicio: "Traumatología",
            medico: "Dr. Roberto Gómez",
            fecha: "18/06/2026",
            horario: "09:00 hs",
            sede: "Caballito",
            costo: 4200,
        },
    ];

    const manejarBusqueda = (e) => {
        e.preventDefault();
    };

    return (
        <section className="paciente-buscar-page">
            <h1>Buscar turnos</h1>

            <p>
                Completá los filtros para encontrar turnos disponibles según tus
                necesidades.
            </p>

            <form className="buscar-form" onSubmit={manejarBusqueda}>
                <div className="form-group">
                    <label>Especialidad</label>
                    <input type="text" placeholder="Ej: Cardiología" />
                </div>

                <div className="form-group">
                    <label>Médico</label>
                    <input type="text" placeholder="Nombre del médico" />
                </div>

                <div className="form-group">
                    <label>Sede</label>
                    <input type="text" placeholder="Ej: Palermo" />
                </div>

                <div className="form-group">
                    <label>Fecha</label>
                    <input type="date" />
                </div>

                <Button variante="simple">Buscar</Button>
            </form>

            <div className="resultados">
                <div className="resultados-header">
                    <h2>Resultados disponibles</h2>

                    <Link to="/carrito" className="ver-carrito-link">
                        Ver carrito
                    </Link>
                </div>

                {turnosDisponibles.map((turno) => (
                    <div className="turno-card" key={turno.id}>
                        <h3>{turno.servicio}</h3>

                        <p>
                            <strong>Médico:</strong> {turno.medico}
                        </p>

                        <p>
                            <strong>Fecha:</strong> {turno.fecha}
                        </p>

                        <p>
                            <strong>Horario:</strong> {turno.horario}
                        </p>

                        <p>
                            <strong>Sede:</strong> {turno.sede}
                        </p>

                        <p>
                            <strong>Costo estimado:</strong> ${turno.costo}
                        </p>

                        <Button variante= "simple"
                            disabled={estaEnCarrito(turno.id)}
                            onClick={() => agregarTurno(turno)}
                        >
                            {estaEnCarrito(turno.id)
                                ? "Ya preseleccionado"
                                : "Preseleccionar turno"}
                        </Button>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default PacienteBuscar;