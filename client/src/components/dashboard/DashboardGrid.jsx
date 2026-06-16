import { Link } from "react-router-dom";
import "./DashboardGrid.css";

function DashboardGrid({ items }) {
    return (
        <nav className="dashboard-grid" aria-label="Opciones del dashboard">
            {items.map((item) => (
                <Link key={item.to} to={item.to} aria-label={item.titulo} className="dashboard-card">
                    <h2>{item.titulo}</h2>
                    <p>{item.descripcion}</p>
                </Link>
            ))}
        </nav>
    );
}

export default DashboardGrid;