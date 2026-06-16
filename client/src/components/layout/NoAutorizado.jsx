import { useNavigate } from "react-router-dom";
import Button from "../../components/button/Button"
function NoAutorizado() {
    const navigate = useNavigate();

    return (
        <div style={{ textAlign: "center", padding: "60px 20px" }}>
            <h1>Acceso denegado</h1>
            <h3>No tenés permisos para ver esta página.</h3>
            <Button onClick={() => navigate(-1)}>Volver</Button>
        </div>
    );
}

export default NoAutorizado;