import "./Perfil.css";

function PerfilMedico({ usuario }) {
    return (
        <section className="perfil-page">
            <div className="perfil-header">
                <span className="perfil-badge medico">Médico</span>
                <h1>Mi perfil profesional</h1>
                <p>Consultá la información asociada a tu cuenta médica.</p>
            </div>

            <div className="perfil-card">
                <div className="perfil-avatar medico">
                    {usuario.email?.charAt(0).toUpperCase() || "M"}
                </div>

                <div className="perfil-info">
                    <h2>Datos de la cuenta</h2>

                    <div className="perfil-grid">
                        <div className="perfil-field">
                            <span>Email</span>
                            <strong>{usuario.email || "No informado"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>Rol</span>
                            <strong>{usuario.rol}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>ID de usuario</span>
                            <strong>{usuario.id || usuario._id || "No disponible"}</strong>
                        </div>

                        <div className="perfil-field">
                            <span>ID de médico</span>
                            <strong>{usuario.perfilId || "No asociado"}</strong>
                        </div>
                    </div>
                </div>
            </div>

            {!usuario.perfilId && (
                <div className="perfil-alert">
                    Este usuario todavía no tiene un perfil médico asociado.
                    Para ver datos completos, el backend debería devolver el campo <strong>perfilId</strong> en el login.
                </div>
            )}
        </section>
    );
}

export default PerfilMedico;