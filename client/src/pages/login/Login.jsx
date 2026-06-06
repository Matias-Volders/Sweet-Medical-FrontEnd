import "./Login.css";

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

                    <button type="submit">
                        Ingresar
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Login;