import "./Login.css";
import Button from "../../components/button/Button";

function Login() {
    return (
        <section className="login-page">
            <div className="login-card">
                <h1>Iniciar sesión</h1>

                <p className="login-description">
                    Ingresá tu usuario y contraseña para aceder.
                </p>

                <form className="login-form">
                    <label htmlFor="usuario">Usuario</label>
                    <input
                        id="usuario"
                        type="text"
                        placeholder="Ingrese su usuario"
                    />

                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Ingrese su contraseña"
                    />

                    <Button variante="confirmar">
                        Ingresar
                    </Button>
                </form>
            </div>
        </section>
    );
}

export default Login;