import "./Select.css";

function Select({ label, value, onChange, options = [], disabled = false }) {
    const selectId = label?.toLowerCase().replace(/\s+/g, "-");

    return (
        <div className="form-group">
            {label && <label htmlFor={selectId}>{label}</label>}
            <select
                id={selectId}
                value={value}
                onChange={onChange}
                disabled={disabled}
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        </div>
    );
}

export default Select;