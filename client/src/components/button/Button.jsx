import "./Button.css";

function Button({
    children,
    tipo = "simple",
    ...props
}) {
    return (
        <button
            className={`app-button app-button-${tipo}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;