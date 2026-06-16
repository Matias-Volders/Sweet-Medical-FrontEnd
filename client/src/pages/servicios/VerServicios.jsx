import { useAuth } from "../../context/AuthContext";
import ServiciosPaciente from "./ServiciosPaciente";
import ServiciosMedico from "./ServiciosMedico";
import "./VerServicios.css";

function VerServicios() {
    const { esMedico } = useAuth();

    return esMedico ? <ServiciosMedico /> : <ServiciosPaciente />;
}

export default VerServicios;
