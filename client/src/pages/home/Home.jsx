import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
    return (
        <section className="home">
            <div className="home-hero">
                <div className="home-hero-content">
                    <span className="home-badge">Sweet Medical</span>

                    <h1 className="home-title">
                        Reservá tus turnos médicos de forma simple y rápida
                    </h1>

                    <p className="home-description">
                        Buscá profesionales, consultá servicios disponibles, revisá la
                        cobertura de tu obra social y preseleccioná los turnos que más se
                        adapten a tus necesidades.
                    </p>

                    <div className="home-actions">
                        <Link to="/buscar-turnos" className="home-button home-button-primary">
                            Buscar turnos
                        </Link>

                        <Link to="/servicios" className="home-button home-button-secondary">
                            Ver servicios
                        </Link>
                    </div>
                </div>

                <div className="home-card">
                    <div className="home-card-header">
                        <span className="home-card-icon"></span>
                        <div>
                            <h2>Próximo turno disponible</h2>
                            <p>Consulta clínica general</p>
                        </div>
                    </div>

                    <div className="home-card-info">
                        <p>
                            <strong>Médico:</strong> Dra. Laura Martínez
                        </p>
                        <p>
                            <strong>Fecha:</strong> Miércoles 12 de junio
                        </p>
                        <p>
                            <strong>Horario:</strong> 10:30 hs
                        </p>
                        <p>
                            <strong>Sede:</strong> Palermo
                        </p>
                    </div>

                    <Link to="/buscar" className="home-card-link">
                        Ver disponibilidad
                    </Link>
                </div>
            </div>

            <div className="home-section">
                <h2 className="home-section-title">¿Qué podés hacer?</h2>

                <div className="home-features">
                    <article className="home-feature">
                        <span className="home-feature-icon"></span>
                        <h3>Buscar turnos</h3>
                        <p>
                            Filtrá por médico, especialidad, sede, fecha y cobertura para
                            encontrar el turno que necesitás.
                        </p>
                    </article>

                    <article className="home-feature">
                        <span className="home-feature-icon"></span>
                        <h3>Preseleccionar</h3>
                        <p>
                            Agregá turnos a una preselección similar a un carrito y revisalos
                            antes de avanzar.
                        </p>
                    </article>

                    <article className="home-feature">
                        <span className="home-feature-icon"></span>
                        <h3>Recibir avisos</h3>
                        <p>
                            Visualizá mensajes de confirmación, errores y notificaciones
                            importantes dentro de la plataforma.
                        </p>
                    </article>
                </div>
            </div>

            <div className="home-section home-steps-section">
                <h2 className="home-section-title">Cómo funciona</h2>

                <div className="home-steps">
                    <div className="home-step">
                        <span>1</span>
                        <div>
                            <h3>Buscás un turno</h3>
                            <p>Ingresás los filtros según la atención que necesitás.</p>
                        </div>
                    </div>

                    <div className="home-step">
                        <span>2</span>
                        <div>
                            <h3>Comparás opciones</h3>
                            <p>Revisás horarios, sedes, médicos y costo estimado.</p>
                        </div>
                    </div>

                    <div className="home-step">
                        <span>3</span>
                        <div>
                            <h3>Preseleccionás</h3>
                            <p>Guardás los turnos elegidos en tu carrito temporal.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="home-cta">
                <h2>Empezá a buscar tu próximo turno</h2>
                <p>
                    Accedé a la búsqueda de turnos disponibles y encontrá la opción que
                    mejor se adapte a vos.
                </p>

                <Link to="/buscar" className="home-button home-button-primary">
                    Ir a búsqueda de turnos
                </Link>
            </div>
        </section>
    );
}

export default Home;