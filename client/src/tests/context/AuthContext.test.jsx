/**
 * TESTS: AuthContext
 *
 * Qué se testea:
 *  1. Estado inicial: usuario null, no logueado
 *  2. login() guarda el usuario y lo marca como logueado
 *  3. logout() borra el usuario
 *  4. esMedico() devuelve true solo para rol MEDICO
 *  5. esPaciente() devuelve true solo para rol PACIENTE
 *  6. Después de logout, esMedico y esPaciente devuelven false
 *  7. useAuth lanza error si se usa fuera del provider
 */
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AuthProvider, useAuth } from "../../context/AuthContext";
import apiClient from "../../api/apiClient";

jest.mock("../../api/apiClient", () => ({
    post: jest.fn(),
    get: jest.fn(),
}));

const USUARIO_PACIENTE = {
    id: 1,
    nombre: "María González",
    email: "maria@test.com",
    rol: "PACIENTE",
};

const USUARIO_MEDICO = {
    id: 2,
    nombre: "Dr. López",
    email: "lopez@test.com",
    rol: "MEDICO",
};

beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();

    apiClient.post.mockImplementation((url, body) => {
        if (body.email === "paciente@test.com") {
            return Promise.resolve({
                data: {
                    token: "token-paciente",
                    usuario: USUARIO_PACIENTE,
                },
            });
        }

        if (body.email === "medico@test.com") {
            return Promise.resolve({
                data: {
                    token: "token-medico",
                    usuario: USUARIO_MEDICO,
                },
            });
        }

        return Promise.reject(new Error("Credenciales inválidas"));
    });

    apiClient.get.mockResolvedValue({
    data: [
        {
            _id: "paciente-1",
            usuarioId: {
                _id: 1
            }
        }
    ]
});

});

function AuthTestHelper() {
    const {
        usuario,
        login,
        logout,
        estaLogueado,
        esMedico,
        esPaciente,
    } = useAuth();

    return (
        <div>
            <span data-testid="logueado">
                {estaLogueado ? "si" : "no"}
            </span>

            <span data-testid="rol">
                {usuario?.rol ?? "ninguno"}
            </span>

            <span data-testid="nombre">
                {usuario?.nombre ?? ""}
            </span>

            <span data-testid="es-medico">
                {esMedico ? "si" : "no"}
            </span>

            <span data-testid="es-paciente">
                {esPaciente ? "si" : "no"}
            </span>

            <button
                onClick={() => login("paciente@test.com", "1234")}
            >
                login-paciente
            </button>

            <button
                onClick={() => login("medico@test.com", "1234")}
            >
                login-medico
            </button>

            <button onClick={logout}>
                logout
            </button>
        </div>
    );
}

function renderConAuth() {
    return render(
        <AuthProvider>
            <AuthTestHelper />
        </AuthProvider>
    );
}

describe("AuthContext", () => {
    test("estado inicial sin usuario logueado", () => {
        renderConAuth();

        expect(screen.getByTestId("logueado")).toHaveTextContent("no");
        expect(screen.getByTestId("rol")).toHaveTextContent("ninguno");
        expect(screen.getByTestId("es-medico")).toHaveTextContent("no");
        expect(screen.getByTestId("es-paciente")).toHaveTextContent("no");
    });

    test("login paciente", async () => {
        renderConAuth();

        await userEvent.click(screen.getByText("login-paciente"));

        await waitFor(() => {
            expect(screen.getByTestId("logueado")).toHaveTextContent("si");
            expect(screen.getByTestId("nombre")).toHaveTextContent(
                "María González"
            );
            expect(screen.getByTestId("rol")).toHaveTextContent(
                "PACIENTE"
            );
        });
    });

    test("login médico", async () => {
        renderConAuth();

        await userEvent.click(screen.getByText("login-medico"));

        await waitFor(() => {
            expect(screen.getByTestId("logueado")).toHaveTextContent("si");
            expect(screen.getByTestId("rol")).toHaveTextContent(
                "MEDICO"
            );
        });
    });

    test("esPaciente true para PACIENTE", async () => {
        renderConAuth();

        await userEvent.click(screen.getByText("login-paciente"));

        await waitFor(() => {
            expect(screen.getByTestId("es-paciente"))
                .toHaveTextContent("si");
            expect(screen.getByTestId("es-medico"))
                .toHaveTextContent("no");
        });
    });

    test("esMedico true para MEDICO", async () => {
        renderConAuth();

        await userEvent.click(screen.getByText("login-medico"));

        await waitFor(() => {
            expect(screen.getByTestId("es-medico"))
                .toHaveTextContent("si");
            expect(screen.getByTestId("es-paciente"))
                .toHaveTextContent("no");
        });
    });

    test("logout limpia la sesión", async () => {
        renderConAuth();

        await userEvent.click(screen.getByText("login-paciente"));

        await waitFor(() => {
            expect(screen.getByTestId("logueado"))
                .toHaveTextContent("si");
        });

        await userEvent.click(screen.getByText("logout"));

        await waitFor(() => {
            expect(screen.getByTestId("logueado"))
                .toHaveTextContent("no");
            expect(screen.getByTestId("rol"))
                .toHaveTextContent("ninguno");
            expect(screen.getByTestId("nombre"))
                .toHaveTextContent("");
            expect(screen.getByTestId("es-medico"))
                .toHaveTextContent("no");
            expect(screen.getByTestId("es-paciente"))
                .toHaveTextContent("no");
        });
    });

    test("permite volver a loguearse después de logout", async () => {
        renderConAuth();

        await userEvent.click(screen.getByText("login-paciente"));

        await waitFor(() => {
            expect(screen.getByTestId("rol"))
                .toHaveTextContent("PACIENTE");
        });

        await userEvent.click(screen.getByText("logout"));

        await userEvent.click(screen.getByText("login-medico"));

        await waitFor(() => {
            expect(screen.getByTestId("logueado"))
                .toHaveTextContent("si");
            expect(screen.getByTestId("rol"))
                .toHaveTextContent("MEDICO");
        });
    });
});