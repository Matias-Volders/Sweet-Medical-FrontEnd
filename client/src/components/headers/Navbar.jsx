import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useNotificacionesContext } from "../../context/NotificacionesContext";
import Button from "../button/Button";
import "./Navbar.css";

const Navbar = () => {
    const navigate = useNavigate();
    const { estaLogueado, esPaciente, esMedico, logout } = useAuth();
    const { cantidadNoLeidas } = useNotificacionesContext();
    const [menuAbierto, setMenuAbierto] = useState(false);

    const cerrarMenu = () => setMenuAbierto(false);

    const handleLogout = () => {
        logout();
        cerrarMenu();
        navigate("/");
    };

    const linkNotificaciones = (
        <Link to="/notificaciones" onClick={cerrarMenu} className="navbar-link-notificaciones">
            Notificaciones
            {cantidadNoLeidas > 0 && (
                <span className="navbar-badge" aria-label={`${cantidadNoLeidas} notificaciones sin leer`}>
                    {cantidadNoLeidas}
                </span>
            )}
        </Link>
    );

    return (
        <nav className="navbar" aria-label="Navegación principal">
            <Button
                type="button"
                tipo="simple"
                id="navbar-toggle"
                onClick={() => setMenuAbierto(!menuAbierto)}
                ariaLabel={menuAbierto ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={menuAbierto}
            >
                ☰
            </Button>

            <div className={`navbar-links ${menuAbierto ? "open" : ""}`}>
                {!estaLogueado && (
                    <Link to="/login" onClick={cerrarMenu}>
                        Login
                    </Link>
                )}

                {estaLogueado && esPaciente && (
                    <>
                        <Link to="/buscar-turnos" aria-label="Buscar turnos disponibles" onClick={cerrarMenu}>
                            Buscar turnos
                        </Link>
                        <Link to="/paciente/turnos" onClick={cerrarMenu}>
                            Mis turnos
                        </Link>
                        <Link to="/paciente/historial" onClick={cerrarMenu}>
                            Historial
                        </Link>
                        {linkNotificaciones}
                        <Link to="/carrito" onClick={cerrarMenu}>
                            Carrito
                        </Link>
                        <Link to="/perfil" onClick={cerrarMenu}>
                            Perfil
                        </Link>
                    </>
                )}

                {estaLogueado && esMedico && (
                    <>
                        <Link to="/medico/turnos" onClick={cerrarMenu}>
                            Mis turnos
                        </Link>
                        <Link to="/medico/disponibilidad" onClick={cerrarMenu}>
                            Disponibilidad
                        </Link>
                        <Link to="/servicios" onClick={cerrarMenu}>
                            Servicios
                        </Link>
                        <Link to="/medico/historial" onClick={cerrarMenu}>
                            Historial
                        </Link>
                        {linkNotificaciones}
                        <Link to="/perfil" onClick={cerrarMenu}>
                            Perfil
                        </Link>
                    </>
                )}

                {estaLogueado && (
                    <Button
                        type="button"
                        tipo="simple"
                        id="navbar-logout"
                        onClick={handleLogout}
                        ariaLabel="Cerrar sesión de Sweet Medical"
                    >
                        Cerrar sesión
                    </Button>
                )}
            </div>
        </nav>
    );
};

export default Navbar;