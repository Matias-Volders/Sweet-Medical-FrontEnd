import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <section className="home" aria-label="Área principal de Sweet Medical">
            <div className="home-hero">
                <div className="home-hero-content">
                    <span className="home-badge">Sweet Medical</span>

                    <h1 className="home-title">
                        Reservá tus turnos médicos de forma simple y rápida
                    </h1>

                    <p className="home-description">
                        Una plataforma web para pacientes y médicos. Consultá servicios,
                        gestioná turnos, recibí notificaciones y organizá la atención médica
                        desde un solo lugar.
                    </p>

                    <div className="home-actions">
                        <Link to="/login" className="home-login-button">
                            Iniciar sesión
                        </Link>
                    </div>
                </div>
            </div>

            <div className="home-section">
                <h2 className="home-section-title">¿Qué ofrece Sweet Medical?</h2>

                <div className="home-features">
                    <article className="home-feature">
                        <h3>Búsqueda de servicios</h3>
                        <p>
                            Consultá especialidades y prácticas médicas disponibles de forma
                            clara y ordenada.
                        </p>
                    </article>

                    <article className="home-feature">
                        <h3>Gestión de turnos</h3>
                        <p>
                            Los pacientes pueden visualizar sus turnos y los médicos pueden
                            administrar su agenda.
                        </p>
                    </article>

                    <article className="home-feature">
                        <h3>Notificaciones</h3>
                        <p>
                            Recibí avisos importantes sobre turnos, cambios, confirmaciones y
                            novedades.
                        </p>
                    </article>
                </div>
            </div>

            <div className="home-section home-steps-section">
                <h2 className="home-section-title">Cómo funciona</h2>

                <div className="home-steps">
                    <div className="home-step">
                        <span aria-hidden="true">1</span>
                        <div>
                            <h3>Ingresás a la plataforma</h3>
                            <p>Iniciás sesión con tu usuario de paciente o médico.</p>
                        </div>
                    </div>

                    <div className="home-step">
                        <span aria-hidden="true">2</span>
                        <div>
                            <h3>Accedés a tu panel</h3>
                            <p>
                                Según tu rol, vas a ver las funcionalidades correspondientes.
                            </p>
                        </div>
                    </div>

                    <div className="home-step">
                        <span aria-hidden="true">3</span>
                        <div>
                            <h3>Gestionás tu atención</h3>
                            <p>Consultás servicios, turnos, perfil y notificaciones.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="home-cta">
                <h2>Organizá tu atención médica con Sweet Medical</h2>
                <p>
                    Una experiencia simple, moderna y pensada para pacientes y profesionales.
                </p>

                <Link to="/login" className="home-login-button secondary">
                    Iniciar sesión
                </Link>
            </div>
        </section>
    );
}

export default Home;