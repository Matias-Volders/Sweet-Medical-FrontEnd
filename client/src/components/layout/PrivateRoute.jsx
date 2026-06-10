import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
/**
 * PrivateRoute — protege rutas según autenticación y rol.
    Props:
    - children:      el componente a renderizar si pasa la guardia
    - rolRequerido:  "PACIENTE" | "MEDICO" | undefined (cualquier logueado)

    Comportamiento:
    - No logueado          → /login
    - Rol incorrecto        → /no-autorizado
    - OK                    → renderiza children
 */
function PrivateRoute({ children, rolRequerido }) {
    const { estaLogueado, usuario, cargandoSesion } = useAuth();

    // Espera a que termine de leer el localStorage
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
