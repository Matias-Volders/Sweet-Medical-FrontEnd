import Navbar from "./Navbar";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <div className="header-container">
                <div className="header-logo">
                    <span className="header-logo-icon">✚</span>
                    <div>
                        <h1>Sweet Medical</h1>
                        <p>Plataforma de turnos médicos</p>
                    </div>
                </div>

                <Navbar />
            </div>
        </header>
    );
}

export default Header;