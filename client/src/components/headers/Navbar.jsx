import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import "./Navbar.css";

const Navbar = () => {
    const navigate = useNavigate();
    const { usuario, estaLogueado, esPaciente, esMedico, logout } = useAuth();

    const handleLogout = () => {
        logout();
        navigate("/");
    };

    return (
        <nav className="navbar" aria-label="Navegación principal">

            <div className="navbar-links">
                {!estaLogueado && (
                    <>
                        <Link to="/login">Login</Link>
                    </>
                )}

                {estaLogueado && esPaciente && (
                    <>

                        <Link to="/buscar-turnos" aria-label="Buscar turnos disopnibles">Buscar turnos</Link>
                        <Link to="/paciente/turnos">Mis turnos</Link>
                        <Link to="/paciente/historial">Historial</Link>
                        <Link to="/notificaciones">Notificaciones</Link>
                        <Link to="/carrito">Carrito</Link>
                        <Link to="/perfil">Perfil</Link>
                    </>
                )}

                {estaLogueado && esMedico && (
                    <>

                        <Link to="/medico/turnos">Mis turnos</Link>
                        <Link to="/medico/disponibilidad">Disponibilidad</Link>
                        <Link to="/servicios">Servicios</Link>
                        <Link to="/medico/historial">Historial</Link>
                        <Link to="/notificaciones">Notificaciones</Link>
                        <Link to="/perfil">Perfil</Link>
                    </>
                )}

                {estaLogueado && (
                    <button type="button" onClick={handleLogout} className="navbar-logout" aria-label="Cerrar sesión de Sweet Medical">
                        Cerrar sesión
                    </button>

                )}
            </div>
        </nav>
    );
};

export default Navbar;