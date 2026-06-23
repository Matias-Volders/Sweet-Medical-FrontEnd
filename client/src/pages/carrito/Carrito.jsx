import { useState } from 'react';
import { Link } from "react-router-dom";
import { useCarrito } from "../../context/CarritoContext";
import { useAuth } from "../../context/AuthContext";
import { reservarTurno  } from "../../api/turnosApi"
import "./Carrito.css";
import Button from "../../components/button/Button";
import TurnoCard from "../../components/turnoCard/TurnoCard";
import ToastContainer from "../../components/toasts/ToastContainer";
import {useToast} from "../../hooks/useToast";
import {useMedicoDisponibilidad} from "../../hooks/useMedicoDisponibilidad";

function Carrito() {
    const { turnosSeleccionados, eliminarTurno, vaciarCarrito } = useCarrito();
    const { usuario } = useAuth();
    const [cargando, setCargando] = useState(false);
    const { toasts, agregarToast, quitarToast } = useToast();

    const handleConfirmar = async () => {
        setCargando(true);
        try {
            await Promise.all(
                turnosSeleccionados.map((turno) =>
                    reservarTurno(turno._id, usuario.pacienteId)
                )
            );
            vaciarCarrito();
            agregarToast( "Turnos confirmados con éxito", "exito");
        } catch (error) {
            agregarToast( "No se pudieron confirmar los turnos. Intente nuevamente en unos minutos.", "error");
        } finally {
            setCargando(false);
        }
    };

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
                                        onClick={() => {
                                            eliminarTurno(turno._id)
                                            agregarToast( "Turno eliminado de preselección con éxito", "exito");
                                        }}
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
                            <Button
                                tipo="confirmar"
                                ariaLabel="Confirmar preselección"
                                onClick={handleConfirmar}
                                disabled={cargando}
                            >
                                { cargando ? "Confirmando..." : "Confirmar preselección" }
                            </Button>
                        </div>
                    </div>
                </>
            )}

            <ToastContainer toasts={toasts} onClose={quitarToast} />
        </section>
    );
}

export default Carrito;