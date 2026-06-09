/**
 * TESTS: PrivateRoute (guard de rutas)

 * Estrategia: mockeamos useAuth con jest.mock para controlar exactamente qué usuario está logueado en cada test, sin depender
de useEffect ni estado asíncrono.

 * Qué se testea:
    1. Sin usuario → redirige a /login
    2. PACIENTE sin rolRequerido → accede
    3. MEDICO sin rolRequerido → accede
    4. PACIENTE en ruta MEDICO → redirige a /no-autorizado
    5. MEDICO en ruta PACIENTE → redirige a /no-autorizado
    6. PACIENTE en ruta PACIENTE → accede
    7. MEDICO en ruta MEDICO → accede
    8. Sin usuario + rolRequerido → sigue redirigiendo a /login
 */

import { render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";

// Mock del AuthContext — controlamos useAuth por test
const mockUseAuth = jest.fn();
jest.mock("../../context/AuthContext", () => ({
    useAuth: () => mockUseAuth(),
    AuthProvider: ({ children }) => children,
}));

// Importamos PrivateRoute DESPUÉS del mock
import PrivateRoute from "../../components/layout/PrivateRoute";

// Páginas dummy
const PaginaProtegida    = () => <div>Contenido protegido</div>;
const PaginaLogin        = () => <div>Pantalla de login</div>;
const PaginaNoAutorizado = () => <div>No autorizado</div>;

//uso unos usuarios
const PACIENTE = { id: 1, nombre: "María",     email: "maria@test.com", rol: "PACIENTE" };
const MEDICO   = { id: 2, nombre: "Dr. López", email: "lopez@test.com", rol: "MEDICO"   };

function setupAuth(usuario) {
mockUseAuth.mockReturnValue({
    usuario,
    estaLogueado: usuario !== null,        // ← booleano
    esMedico:     usuario?.rol === "MEDICO",
    esPaciente:   usuario?.rol === "PACIENTE",
    cargandoSesion: false,                 // ← necesario para PrivateRoute
});
}

function renderGuard({ usuario = null, rolRequerido = undefined } = {}) {
    setupAuth(usuario);
    return render(
        <MemoryRouter initialEntries={["/protegida"]}>
            <Routes>
                <Route
                    path="/protegida"
                    element={
                        <PrivateRoute rolRequerido={rolRequerido}>
                            <PaginaProtegida />
                        </PrivateRoute>
                    }
                />
                <Route path="/login"         element={<PaginaLogin />} />
                <Route path="/no-autorizado" element={<PaginaNoAutorizado />} />
            </Routes>
        </MemoryRouter>
    );
}

// ─── Tests ────────────────────────────────────────────────────────────────────

describe("PrivateRoute — guard de acceso por rol", () => {

    afterEach(() => mockUseAuth.mockReset());

    test("1. sin usuario logueado redirige a /login", () => {
        renderGuard({ usuario: null });
        expect(screen.getByText("Pantalla de login")).toBeInTheDocument();
        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
    });

    test("2. PACIENTE sin rolRequerido puede acceder", () => {
        renderGuard({ usuario: PACIENTE });
        expect(screen.getByText("Contenido protegido")).toBeInTheDocument();
        expect(screen.queryByText("Pantalla de login")).not.toBeInTheDocument();
    });

    test("3. MEDICO sin rolRequerido puede acceder", () => {
        renderGuard({ usuario: MEDICO });
        expect(screen.getByText("Contenido protegido")).toBeInTheDocument();
    });

    test("4. PACIENTE en ruta de MEDICO redirige a /no-autorizado", () => {
        renderGuard({ usuario: PACIENTE, rolRequerido: "MEDICO" });
        expect(screen.getByText("No autorizado")).toBeInTheDocument();
        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
    });

    test("5. MEDICO en ruta de PACIENTE redirige a /no-autorizado", () => {
        renderGuard({ usuario: MEDICO, rolRequerido: "PACIENTE" });
        expect(screen.getByText("No autorizado")).toBeInTheDocument();
        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
    });

    test("6. PACIENTE en ruta de PACIENTE puede acceder", () => {
        renderGuard({ usuario: PACIENTE, rolRequerido: "PACIENTE" });
        expect(screen.getByText("Contenido protegido")).toBeInTheDocument();
        expect(screen.queryByText("No autorizado")).not.toBeInTheDocument();
    });

    test("7. MEDICO en ruta de MEDICO puede acceder", () => {
        renderGuard({ usuario: MEDICO, rolRequerido: "MEDICO" });
        expect(screen.getByText("Contenido protegido")).toBeInTheDocument();
        expect(screen.queryByText("No autorizado")).not.toBeInTheDocument();
    });

    test("8. sin usuario + rolRequerido PACIENTE sigue redirigiendo a /login", () => {
        renderGuard({ usuario: null, rolRequerido: "PACIENTE" });
        expect(screen.getByText("Pantalla de login")).toBeInTheDocument();
        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
    });

    test("9. sin usuario + rolRequerido MEDICO sigue redirigiendo a /login", () => {
        renderGuard({ usuario: null, rolRequerido: "MEDICO" });
        expect(screen.getByText("Pantalla de login")).toBeInTheDocument();
        expect(screen.queryByText("Contenido protegido")).not.toBeInTheDocument();
    });
});
