import "./Login.css";
import Button from "../../components/button/Button";
import Input from "../../components/input/Input";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Spinner from "../../components/spinner/Spinner";
import apiClient from "../../api/apiClient";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [cargando, setCargando] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setCargando(true);

        try {
            const usuario = await login(email, password);

            apiClient
                .post(`/notificaciones/usuario/${usuario.id}/recordatorios`)
                .catch(() => {});

            if (usuario.rol === "PACIENTE") {
                navigate("/paciente");
            } else if (usuario.rol === "MEDICO") {
                navigate("/medico");
            } else {
                navigate("/");
            }
        } catch (error) {
            setError("Email o contraseña incorrectos");
        } finally {
            setCargando(false);
        }
    };

    return (
        <main className="login-page">
            <section className="login-card">
                <h1>Iniciar sesión</h1>

                <form onSubmit={handleSubmit} className="login-form" aria-busy={cargando}>
                    <Input
                        label="Email"
                        type="email"
                        value={email}
                        placeholder="ejemplo@mail.com"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <Input
                        label="Contraseña"
                        type="password"
                        value={password}
                        placeholder="Ingresá tu contraseña"
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    {error && <p className="login-error" role="alert" aria-live="assertive">{error}</p>}

                    {cargando && <Spinner />}

                    <Button tipo="confirmar" ariaLabel="Iniciar sesión en Sweet Medical" disabled={cargando} type="submit">
                        {cargando ? "Ingresando..." : "Ingresar"}
                    </Button>
                </form>
            </section>
        </main>
    );
};

export default Login;