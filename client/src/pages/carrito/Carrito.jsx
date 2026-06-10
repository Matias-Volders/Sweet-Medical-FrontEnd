import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import "./Carrito.css";
import Button from "../../components/button/Button";
import TurnoCard from "../../components/turnoCard/TurnoCard";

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
                    <Link to="/buscar-turnos" className="carrito-link" aria-label="Ir a buscar turnos disponibles">
                        Buscar turnos
                    </Link>
                </div>
            ) : (
                <>
                    <div className="carrito-lista">
                        {turnosSeleccionados.map((turno) => (
                            <TurnoCard
                                key={turno._id}
                                turno={turno}
                                accion={
                                    <Button
                                        tipo="cancelar"
                                        onClick={() => eliminarTurno(turno._id)}
                                        ariaLabel="Eliminar turno del carrito"
                                    >
                                        Eliminar
                                    </Button>
                                }
                            />
                        ))}
                    </div>

                    <div className="carrito-resumen">
                        <h2>Resumen</h2>
                        <p aria-live="polite">
                            <strong>Cantidad de turnos:</strong> {turnosSeleccionados.length}
                        </p>
                        <div className="carrito-resumen-acciones">
                            <Button tipo="simple" ariaLabel="Vaciar carrito" onClick={vaciarCarrito}>
                                Vaciar carrito
                            </Button>
                            <Button tipo="confirmar" ariaLabel="Confirmar preselección">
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