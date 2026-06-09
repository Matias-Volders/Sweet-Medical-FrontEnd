import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "./Navbar";
import "./Header.css";

function Header() {
    const { estaLogueado, esPaciente, esMedico } = useAuth();

    const obtenerRutaHome = () => {
        if (!estaLogueado) return "/";
        if (esPaciente) return "/paciente";
        if (esMedico) return "/medico";
        return "/";
    };
    return (
        <header className="header">
            <div className="header-container">
                <div className="header-logo">
                    <Link to={obtenerRutaHome()} className="header-logo">
                    <img src="/logo.png" alt="Sweet Medical logo" className="header-logo-icon" />
                    <div>
                            Sweet Medical
                    </div>
                    </Link>
                </div>

                <Navbar />
            </div>
        </header>
    );
}

export default Header;