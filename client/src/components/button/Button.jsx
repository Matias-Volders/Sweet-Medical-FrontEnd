import "./Button.css";

function Button({
    children,
    tipo = "simple",
    ariaLabel,
    ...props
}) {
    return (
        <button
            className={`app-button app-button-${tipo}`}
            aria-label={ariaLabel || undefined}
            aria-disabled={props.disabled || undefined} /* Para que el lector no lea los botones desactivados */
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;