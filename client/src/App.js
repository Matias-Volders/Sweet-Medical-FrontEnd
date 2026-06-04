import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/headers/Header";

import Home from "./feature/home/Home";
import Medico from "./feature/medico/Medico";
import MedicoTurnos from "./feature/medico/turno/MedicoTurnos";
import MedicoDisponibilidad from "./feature/medico/disponibilidad/MedicoDisponibilidad";
import MedicoHistorial from "./feature/medico/historial/MedicoHistorial";

function App() {
    return (
        <BrowserRouter>
            <div className="App">
                <Header />

                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/medico" element={<Medico />} />
                        <Route path="/medico/turnos" element={<MedicoTurnos />} />
                        <Route path="/medico/disponibilidad" element={<MedicoDisponibilidad />} />
                        <Route path="/medico/historial" element={<MedicoHistorial />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;