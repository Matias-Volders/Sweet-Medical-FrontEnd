import { ClipLoader } from "react-spinners";
import "./Spinner.css";

function Spinner({ size = 40 }) {
    return (
        <div className="spinner-wrapper" aria-label="Cargando" role="status">
            <ClipLoader color="#00574f" size={size} />
        </div>
    );
}

export default Spinner;
