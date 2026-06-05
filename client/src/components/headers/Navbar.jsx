import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">
            <Link to="/">Inicio</Link>
            <Link to="/buscar-turnos">Buscar turnos</Link>
            <Link to="/medico">Médico</Link>
            <Link to="/paciente">Paciente</Link>
            <Link to="/carrito">Carrito</Link>
            <Link to="/perfil">Perfil</Link>
            <Link to="/login">Login</Link>
        </nav>
    );
}

export default Navbar;