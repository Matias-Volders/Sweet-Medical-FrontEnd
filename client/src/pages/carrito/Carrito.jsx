import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import "./Carrito.css";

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

                    <Link to="/paciente/buscar" className="carrito-link">
                        Buscar turnos
                    </Link>
                </div>
            ) : (
                <>
                    <div className="carrito-lista">
                        {turnosSeleccionados.map((turno) => (
                            <div className="carrito-card" key={turno.id}>
                                <h2>{turno.servicio}</h2>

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

                                <button
                                    className="boton-eliminar"
                                    onClick={() => eliminarTurno(turno.id)}
                                >
                                    Eliminar
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="carrito-resumen">
                        <h2>Resumen</h2>

                        <p>
                            <strong>Cantidad de turnos:</strong> {turnosSeleccionados.length}
                        </p>

                        <button className="boton-vaciar" onClick={vaciarCarrito}>
                            Vaciar carrito
                        </button>

                        <button className="boton-confirmar">
                            Confirmar preselección
                        </button>
                    </div>
                </>
            )}
        </section>
    );
}

export default Carrito;