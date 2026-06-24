function PerfilField({ label, valor, onChange, name, type = "text", required = false }) {
    if (onChange){
        return (
            <div className="perfil-field">
                <label htmlFor={name}>{label}</label>
                <input
                    id={name}
                    name={name}
                    type={type}
                    value={valor}
                    onChange={onChange}
                    required={required}
                />
            </div>
        );
    }
    return (
        <div className="perfil-field" aria-label={`${label}: ${valor || "No informado"}`}>
            <span aria-hidden="true">{label}</span>
            <strong aria-hidden="true">{valor || "No informado"}</strong>
        </div>
    );
}

export default PerfilField;