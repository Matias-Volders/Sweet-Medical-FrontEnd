import "./Input.css";

function Input({ label, type = "text", placeholder, value, onChange, disabled = false }) {
    return (
        <div className="form-group">
            {label && <label>{label}</label>}
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                disabled={disabled}
            />
        </div>
    );
}

export default Input;