import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import "./Carrito.css";
import Button from "../../components/button/Button";

function Carrito() {
    const { turnosSeleccionados, eliminarTurno, vaciarCarrito } = useCarrito();

    return (
        <section className="carrito-page">
            <h1>Carrito de turnos</h1>

            <p className="carrito-description">
                Acá podés revisar los turnos que preseleccionaste antes de confirmar una reserva.
            </p>

            {turnosSeleccionados.length === 0 ? (
                <div className="carrito-vacio">
                    <h2>No hay turnos preseleccionados</h2>
                    <p>Volvé a la búsqueda para agregar turnos al carrito.</p>
                    <Link to="/buscar-turnos" className="carrito-link">
                        Buscar turnos
                    </Link>
                </div>
            ) : (
                <>
                    <div className="carrito-lista">
                        {turnosSeleccionados.map((turno) => (
                            <div className="carrito-card" key={turno._id}>
                                <h2>{turno.servicio?.nombre}</h2>

                                <p>
                                    <strong>Médico:</strong> {turno.profesional?.nombre}
                                </p>

                                <p>
                                    <strong>Fecha:</strong> {new Date(turno.fechaHora).toLocaleDateString()}
                                </p>

                                <p>
                                    <strong>Horario:</strong> {new Date(turno.fechaHora).toLocaleTimeString()}
                                </p>

                                <p>
                                    <strong>Sede:</strong> {turno.sede}
                                </p>

                                <p>
                                    <strong>Costo estimado:</strong> ${turno.costo}
                                </p>

                                <Button
                                    tipo="cancelar"
                                    onClick={() => eliminarTurno(turno._id)}
                                >
                                    Eliminar
                                </Button>
                            </div>
                        ))}
                    </div>

                    <div className="carrito-resumen">
                        <h2>Resumen</h2>
                        <p>
                            <strong>Cantidad de turnos:</strong> {turnosSeleccionados.length}
                        </p>
                        <div className="carrito-resumen-acciones">
                            <Button tipo="simple" onClick={vaciarCarrito}>
                                Vaciar carrito
                            </Button>
                            <Button tipo="confirmar">
                                Confirmar preselección
                            </Button>
                        </div>
                    </div>
                </>
            )}
        </section>
    );
}

export default Carrito;