import "./Select.css";

const Select = ({ label, value, onChange, options, placeholder = "Seleccioná una opción" }) => {
    return (
        <div className="form-group">
            {label && <label>{label}</label>}
            <select value={value} onChange={onChange}>
                <option value="">{placeholder}</option>
                {options.map(op => (
                    <option key={op.value} value={op.value}>{op.label}</option>
                ))}
            </select>
        </div>
    );
};

export default Select;