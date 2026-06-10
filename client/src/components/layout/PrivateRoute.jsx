import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function PrivateRoute({ children, rolRequerido }) {
    const { estaLogueado, usuario, cargandoSesion } = useAuth();

    if (cargandoSesion) return (
        <div aria-live="polite" aria-busy="true" aria-label="Verificando sesión...">
        </div>
    )

    if (!estaLogueado) {
        return <Navigate to="/login" replace />;
    }

    if (rolRequerido && usuario.rol !== rolRequerido) {
        return <Navigate to="/no-autorizado" replace />;
    }

    return children;
}

export default PrivateRoute;
