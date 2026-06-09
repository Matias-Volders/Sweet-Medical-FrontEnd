function PerfilField({ label, valor }) {
    return (
        <div className="perfil-field">
            <span>{label}</span>
            <strong>{valor || "No informado"}</strong>
        </div>
    );
}

export default PerfilField;