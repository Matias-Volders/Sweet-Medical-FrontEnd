import "./Button.css";

function Button({
    children,
    variante = "simple",
    ...props
}) {
    return (
        <button
            className={`app-button app-button-${variante}`}
            {...props}
        >
            {children}
        </button>
    );
}

export default Button;