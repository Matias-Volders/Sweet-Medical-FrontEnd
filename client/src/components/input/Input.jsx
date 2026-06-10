import "./Input.css";

function Input({ label, type = "text", placeholder, value, onChange, disabled = false, required = false }) {
    const inputId = label?.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="form-group">
            {label && <label htmlFor={inputId}>{label}</label>}
            <input
                id={inputId}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
                aria-disabled={disabled}
                aria-required={required}
            />
        </div>
    );
}

export default Input;