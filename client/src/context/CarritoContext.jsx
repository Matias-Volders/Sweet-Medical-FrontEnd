import { createContext, useContext, useState } from "react";

const CarritoContext = createContext();

export function CarritoProvider({ children }) {
    const [turnosSeleccionados, setTurnosSeleccionados] = useState([]);

    const agregarTurno = (turno) => {
        const yaExiste = turnosSeleccionados.some((t) => t._id === turno._id)

        if (yaExiste) {
            return;
        }

        setTurnosSeleccionados([...turnosSeleccionados, turno]);
    };

    const eliminarTurno = (id) => {
        const turnosFiltrados = turnosSeleccionados.filter((turno) => turno._id !== id)
        setTurnosSeleccionados(turnosFiltrados);
    };

    const vaciarCarrito = () => {
        setTurnosSeleccionados([]);
    };

    const estaEnCarrito = (id) => {
        return turnosSeleccionados.some((turno) => turno._id === id)
    };

    return (
        <CarritoContext.Provider
            value={{
                turnosSeleccionados,
                agregarTurno,
                eliminarTurno,
                vaciarCarrito,
                estaEnCarrito,
            }}
        >
            {children}
        </CarritoContext.Provider>
    );
}

export function useCarrito() {
    return useContext(CarritoContext);
}