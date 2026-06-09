import "./ServicioBadge.css";

function ServicioBadge({ tipo, nombre }) {
    return (
        <span className={`servicio-badge badge-${tipo.toLowerCase()}`}
            aria-label={`Tipo de servicio: ${tipo}`}
        >
            {nombre}
        </span>
    );
}

export default ServicioBadge;