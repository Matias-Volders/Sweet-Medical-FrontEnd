import "./ServicioBadge.css";

function ServicioBadge({ tipo, nombre }) {
    return (
        <span className={`servicio-badge badge-${tipo.toLowerCase()}`}>
            {nombre}
        </span>
    );
}

export default ServicioBadge;