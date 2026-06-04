import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";

import Header from "./components/headers/Header";

import Home from "./pages/home/Home";

import Medico from "./pages/medico/Medico";
import MedicoTurnos from "./pages/medico/turno/MedicoTurnos";
import MedicoDisponibilidad from "./pages/medico/disponibilidad/MedicoDisponibilidad";
import MedicoHistorial from "./pages/medico/historial/MedicoHistorial";

import Paciente from "./pages/paciente/Paciente";
import PacienteTurnos from "./pages/paciente/turno/PacienteTurnos";
import PacienteBuscar from "./pages/paciente/buscar/PacienteBuscar";
import PacienteHistorial from "./pages/paciente/historial/PacienteHistorial";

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

                        <Route path="/paciente" element={<Paciente />} />
                        <Route path="/paciente/turnos" element={<PacienteTurnos />} />
                        <Route path="/paciente/buscar" element={<PacienteBuscar />} />
                        <Route path="/paciente/historial" element={<PacienteHistorial />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;