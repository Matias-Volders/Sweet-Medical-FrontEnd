import "./Perfil.css";

function PerfilPaciente({ usuario }) {
    return (
        <section className="perfil-page">
            <div className="perfil-header">
                <span className="perfil-badge">Paciente</span>
                <h1>Mi perfil</h1>
                <p>Consultá la información asociada a tu cuenta de paciente.</p>
            </div>

            <div className="perfil-card">
                <div className="perfil-avatar">
                    {usuario.email?.charAt(0).toUpperCase() || "P"}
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
                            <span>ID de paciente</span>
                            <strong>{usuario.perfilId || "No asociado"}</strong>
                        </div>
                    </div>
                </div>
            </div>

            {!usuario.perfilId && (
                <div className="perfil-alert">
                    Este usuario todavía no tiene un perfil de paciente asociado.
                    Para ver datos completos, el backend debería devolver el campo <strong>perfilId</strong> en el login.
                </div>
            )}
        </section>
    );
}

export default PerfilPaciente;