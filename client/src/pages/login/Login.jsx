import "./Login.css";
import Button from "../../components/button/Button";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";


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
                <p>Ingresá con tu cuenta para acceder a Sweet Medical.</p>

                <form onSubmit={handleSubmit} className="login-form">
                    <label>
                        Email
                        <input
                            type="email"
                            value={email}
                            placeholder="ejemplo@mail.com"
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>

                    <label>
                        Contraseña
                        <input
                            type="password"
                            value={password}
                            placeholder="Ingresá tu contraseña"
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </label>

                    {error && <p className="login-error">{error}</p>}

                    <Button tipo="confirmar" disabled={cargando}>
                        {cargando ? "Ingresando..." : "Ingresar"}
                    </Button>
                </form>
            </section>
        </main>
    );
};

export default Login;