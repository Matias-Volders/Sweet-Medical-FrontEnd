function PerfilField({ label, valor }) {
    return (
        <div className="perfil-field" aria-label={`${label}: ${valor || "No informado"}`}>
            <span aria-hidden="true">{label}</span>
            <strong aria-hidden="true">{valor || "No informado"}</strong>
        </div>
    );
}

export default PerfilField;