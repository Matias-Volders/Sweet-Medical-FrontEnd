/**
 * TESTS: CarritoContext
 *
 * Qué se testea:
 *  1. Estado inicial vacío
 *  2. agregarTurno agrega un turno correctamente
 *  3. agregarTurno NO agrega el mismo turno dos veces (por id)
 *  4. eliminarTurno quita el turno correcto
 *  5. vaciarCarrito deja la lista vacía
 *  6. estaEnCarrito retorna true/false correctamente
 *  7. Se pueden agregar múltiples turnos distintos
 */

import { render, screen, act } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { CarritoProvider, useCarrito } from "../../context/CarritoContext";

// Componente auxiliar que expone el contexto en pantalla para poder asertarlo
function CarritoTestHelper({ accion }) {
    const { turnosSeleccionados, agregarTurno, eliminarTurno, vaciarCarrito, estaEnCarrito } = useCarrito();

    return (
        <div>
            <span data-testid="cantidad">{turnosSeleccionados.length}</span>
            <span data-testid="lista">
                {turnosSeleccionados.map((t) => t._id).join(",")}
            </span>
            <span data-testid="esta-id1">{estaEnCarrito(1) ? "si" : "no"}</span>
            <span data-testid="esta-id2">{estaEnCarrito(2) ? "si" : "no"}</span>

            <button onClick={() => agregarTurno({ _id: 1, servicio: "Clínica", medico: "Dr. López", fecha: "12/06/2026", horario: "10:00 hs", sede: "Palermo", costo: 3500 })}>
                agregar-1
            </button>
            <button onClick={() => agregarTurno({ _id: 2, servicio: "Cardiología", medico: "Dr. Pérez", fecha: "15/06/2026", horario: "14:00 hs", sede: "Recoleta", costo: 5000 })}>
                agregar-2
            </button>
            <button onClick={() => eliminarTurno(1)}>eliminar-1</button>
            <button onClick={() => vaciarCarrito()}>vaciar</button>
        </div>
    );
}

function renderConContexto() {
    return render(
        <CarritoProvider>
            <CarritoTestHelper />
        </CarritoProvider>
    );
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("CarritoContext", () => {

    test("1. el carrito empieza vacío", () => {
        renderConContexto();
        expect(screen.getByTestId("cantidad").textContent).toBe("0");
        expect(screen.getByTestId("lista").textContent).toBe("");
    });

    test("2. agregarTurno agrega un turno al carrito", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        expect(screen.getByTestId("cantidad").textContent).toBe("1");
        expect(screen.getByTestId("lista").textContent).toBe("1");
    });

    test("3. agregarTurno no agrega el mismo turno dos veces", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        await userEvent.click(screen.getByText("agregar-1")); // segundo click — debe ignorarse
        expect(screen.getByTestId("cantidad").textContent).toBe("1");
    });

    test("4. se pueden agregar múltiples turnos distintos", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        await userEvent.click(screen.getByText("agregar-2"));
        expect(screen.getByTestId("cantidad").textContent).toBe("2");
        expect(screen.getByTestId("lista").textContent).toBe("1,2");
    });

    test("5. eliminarTurno quita solo el turno indicado", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        await userEvent.click(screen.getByText("agregar-2"));
        await userEvent.click(screen.getByText("eliminar-1"));
        expect(screen.getByTestId("cantidad").textContent).toBe("1");
        expect(screen.getByTestId("lista").textContent).toBe("2"); // queda solo el 2
    });

    test("6. vaciarCarrito deja el carrito completamente vacío", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        await userEvent.click(screen.getByText("agregar-2"));
        await userEvent.click(screen.getByText("vaciar"));
        expect(screen.getByTestId("cantidad").textContent).toBe("0");
        expect(screen.getByTestId("lista").textContent).toBe("");
    });

    test("7. estaEnCarrito devuelve true si el turno fue agregado", async () => {
        renderConContexto();
        expect(screen.getByTestId("esta-id1").textContent).toBe("no");
        await userEvent.click(screen.getByText("agregar-1"));
        expect(screen.getByTestId("esta-id1").textContent).toBe("si");
    });

    test("8. estaEnCarrito devuelve false para turnos no agregados", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        // agregamos el 1 pero no el 2
        expect(screen.getByTestId("esta-id2").textContent).toBe("no");
    });

    test("9. eliminar un turno no afecta al resto", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        await userEvent.click(screen.getByText("agregar-2"));
        await userEvent.click(screen.getByText("eliminar-1"));
        // el 2 sigue en carrito
        expect(screen.getByTestId("esta-id2").textContent).toBe("si");
        // el 1 ya no
        expect(screen.getByTestId("esta-id1").textContent).toBe("no");
    });

    test("10. vaciar y volver a agregar funciona correctamente", async () => {
        renderConContexto();
        await userEvent.click(screen.getByText("agregar-1"));
        await userEvent.click(screen.getByText("vaciar"));
        expect(screen.getByTestId("cantidad").textContent).toBe("0");
        await userEvent.click(screen.getByText("agregar-1")); // debe poder agregarse de nuevo
        expect(screen.getByTestId("cantidad").textContent).toBe("1");
    });
});
